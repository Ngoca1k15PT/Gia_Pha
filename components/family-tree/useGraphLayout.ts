"use client";

import { useMemo } from 'react';
import dagre from 'dagre';
import { MarkerType } from '@xyflow/react';
import type { Edge } from '@xyflow/react';
import { FamilyData, FamilyMember, getGenerationLabel } from '@/data/familyData';
import type { PersonNodeData, PersonNodeType } from './PersonNode';

const NODE_WIDTH = 160;
const NODE_HEIGHT = 120;
const SPOUSE_GAP = 200;
const GENERATION_GAP = 180;

interface LayoutResult {
  nodes: PersonNodeType[];
  edges: Edge[];
  generationBands: { generation: number; label: string; y: number; height: number }[];
}

export function useGraphLayout(
  familyData: FamilyData,
  selectedMemberId: string | null,
  highlightedIds: Set<string>
): LayoutResult {
  return useMemo(() => {
    const g = new dagre.graphlib.Graph();
    g.setGraph({
      rankdir: 'TB',
      nodesep: 60,
      ranksep: GENERATION_GAP,
      marginx: 50,
      marginy: 50,
    });
    g.setDefaultEdgeLabel(() => ({}));

    const memberMap = new Map<string, FamilyMember>();
    familyData.members.forEach(m => memberMap.set(m.id, m));

    // Track couples to layout them together
    const processedCouples = new Set<string>();
    const coupleGroups: { primary: FamilyMember; spouses: FamilyMember[] }[] = [];

    // Create couple groups
    familyData.members.forEach(member => {
      if (processedCouples.has(member.id)) return;
      
      const group: { primary: FamilyMember; spouses: FamilyMember[] } = {
        primary: member,
        spouses: [],
      };

      member.spouseIds.forEach(spouseId => {
        const spouse = memberMap.get(spouseId);
        if (spouse && !processedCouples.has(spouse.id)) {
          group.spouses.push(spouse);
          processedCouples.add(spouse.id);
        }
      });

      coupleGroups.push(group);
      processedCouples.add(member.id);
    });

    // Add nodes to dagre - use couple groups to position couples together
    familyData.members.forEach(member => {
      g.setNode(member.id, { 
        width: NODE_WIDTH, 
        height: NODE_HEIGHT,
        generation: member.generation,
      });
    });

    // Add parent-child edges
    const edges: Edge[] = [];
    familyData.members.forEach(member => {
      member.parentIds.forEach(parentId => {
        const edgeId = `${parentId}-${member.id}`;
        g.setEdge(parentId, member.id);
        edges.push({
          id: edgeId,
          source: parentId,
          target: member.id,
          type: 'smoothstep',
          style: { 
            stroke: 'hsl(220, 50%, 50%)', 
            strokeWidth: 2,
          },
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: 'hsl(220, 50%, 50%)',
            width: 15,
            height: 15,
          },
        });
      });
    });

    // Add spouse edges (not in dagre layout, just for visualization)
    familyData.members.forEach(member => {
      member.spouseIds.forEach(spouseId => {
        const edgeKey = [member.id, spouseId].sort().join('-spouse-');
        if (!edges.find(e => e.id === edgeKey)) {
          edges.push({
            id: edgeKey,
            source: member.id,
            target: spouseId,
            type: 'straight',
            style: { 
              stroke: 'hsl(350, 60%, 55%)', 
              strokeWidth: 2,
              strokeDasharray: '5,5',
            },
          });
        }
      });
    });

    // Run layout
    dagre.layout(g);

    // Extract positions and create nodes
    const nodes: PersonNodeType[] = [];
    const generationYs = new Map<number, { min: number; max: number }>();

    g.nodes().forEach(nodeId => {
      const nodeWithPosition = g.node(nodeId);
      const member = memberMap.get(nodeId);
      if (!member) return;

      const isSelected = selectedMemberId === member.id;
      const isHighlighted = highlightedIds.has(member.id);
      const isDimmed = selectedMemberId !== null && !isHighlighted;

      // Track generation bounds
      const currentBounds = generationYs.get(member.generation) || { 
        min: Infinity, 
        max: -Infinity 
      };
      generationYs.set(member.generation, {
        min: Math.min(currentBounds.min, nodeWithPosition.y - NODE_HEIGHT / 2),
        max: Math.max(currentBounds.max, nodeWithPosition.y + NODE_HEIGHT / 2),
      });

      nodes.push({
        id: member.id,
        type: 'person',
        position: {
          x: nodeWithPosition.x - NODE_WIDTH / 2,
          y: nodeWithPosition.y - NODE_HEIGHT / 2,
        },
        data: {
          member,
          isSelected,
          isHighlighted,
          isDimmed,
        },
      });
    });

    // Create generation bands
    const generationBands = Array.from(generationYs.entries())
      .map(([generation, bounds]) => ({
        generation,
        label: getGenerationLabel(generation),
        y: bounds.min - 20,
        height: bounds.max - bounds.min + 40,
      }))
      .sort((a, b) => a.generation - b.generation);

    return { nodes, edges, generationBands };
  }, [familyData, selectedMemberId, highlightedIds]);
}

