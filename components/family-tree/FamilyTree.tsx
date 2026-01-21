"use client";

import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  useReactFlow,
  ReactFlowProvider,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { motion } from 'framer-motion';
import PersonNode, { PersonNodeData, PersonNodeType } from './PersonNode';
import { PersonDrawer } from './PersonDrawer';
import { SearchBox } from './SearchBox';
import { FamilyTreeControls } from './FamilyTreeControls';
import { Legend } from './Legend';
import { AddMemberDialog } from './AddMemberDialog';
import { useGraphLayout } from './useGraphLayout';
import { 
  FamilyData, 
  FamilyMember, 
  getImmediateRelatives, 
  sampleFamilyData,
  getMemberById 
} from '@/data/familyData';
import { TreePine, Info } from 'lucide-react';

const nodeTypes = {
  person: PersonNode,
};

interface FamilyTreeInnerProps {
  familyData: FamilyData;
  onAddMember: (member: FamilyMember) => void;
}

function FamilyTreeInner({ familyData, onAddMember }: FamilyTreeInnerProps) {
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  const [hoveredMemberId, setHoveredMemberId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const reactFlowInstance = useReactFlow();
  const containerRef = useRef<HTMLDivElement>(null);

  // Calculate highlighted IDs based on selection or hover
  const highlightedIds = useMemo(() => {
    const targetId = selectedMemberId || hoveredMemberId;
    if (!targetId) return new Set<string>();
    
    const member = getMemberById(familyData, targetId);
    if (!member) return new Set<string>();
    
    return getImmediateRelatives(familyData, member);
  }, [selectedMemberId, hoveredMemberId, familyData]);

  const { nodes, edges } = useGraphLayout(
    familyData,
    selectedMemberId,
    highlightedIds
  );

  const handleNodeClick = useCallback((_event: React.MouseEvent, node: PersonNodeType) => {
    const nodeData = node.data;
    setSelectedMemberId(nodeData.member.id);
    setDrawerOpen(true);
    
    // Center on the clicked node
    reactFlowInstance.setCenter(
      node.position.x + 80,
      node.position.y + 60,
      { zoom: 1, duration: 500 }
    );
  }, [reactFlowInstance]);

  const handleNodeMouseEnter = useCallback((_event: React.MouseEvent, node: PersonNodeType) => {
    const nodeData = node.data;
    setHoveredMemberId(nodeData.member.id);
  }, []);

  const handleNodeMouseLeave = useCallback(() => {
    setHoveredMemberId(null);
  }, []);

  const handlePaneClick = useCallback(() => {
    setSelectedMemberId(null);
    setDrawerOpen(false);
  }, []);

  const handleSearchSelect = useCallback((member: FamilyMember) => {
    setSelectedMemberId(member.id);
    setDrawerOpen(true);
    
    // Find the node position and center on it
    const node = nodes.find(n => n.id === member.id);
    if (node) {
      reactFlowInstance.setCenter(
        node.position.x + 80,
        node.position.y + 60,
        { zoom: 1.2, duration: 500 }
      );
    }
  }, [nodes, reactFlowInstance]);

  const handleDrawerSelectMember = useCallback((id: string) => {
    setSelectedMemberId(id);
    
    const node = nodes.find(n => n.id === id);
    if (node) {
      reactFlowInstance.setCenter(
        node.position.x + 80,
        node.position.y + 60,
        { zoom: 1.2, duration: 500 }
      );
    }
  }, [nodes, reactFlowInstance]);

  const handleZoomIn = useCallback(() => {
    reactFlowInstance.zoomIn({ duration: 200 });
  }, [reactFlowInstance]);

  const handleZoomOut = useCallback(() => {
    reactFlowInstance.zoomOut({ duration: 200 });
  }, [reactFlowInstance]);

  const handleFitView = useCallback(() => {
    reactFlowInstance.fitView({ padding: 0.2, duration: 500 });
  }, [reactFlowInstance]);

  const handleReset = useCallback(() => {
    setSelectedMemberId(null);
    setDrawerOpen(false);
    reactFlowInstance.fitView({ padding: 0.2, duration: 500 });
  }, [reactFlowInstance]);

  // Fit view on initial load
  useEffect(() => {
    const timer = setTimeout(() => {
      reactFlowInstance.fitView({ padding: 0.2, duration: 800 });
    }, 100);
    return () => clearTimeout(timer);
  }, [reactFlowInstance]);

  const selectedMember = selectedMemberId 
    ? getMemberById(familyData, selectedMemberId) 
    : null;

  return (
    <div ref={containerRef} className="w-full h-full relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodeClick={handleNodeClick}
        onNodeMouseEnter={handleNodeMouseEnter}
        onNodeMouseLeave={handleNodeMouseLeave}
        onPaneClick={handlePaneClick}
        fitView
        minZoom={0.1}
        maxZoom={2}
        defaultViewport={{ x: 0, y: 0, zoom: 0.8 }}
        proOptions={{ hideAttribution: true }}
      >
        <Background 
          variant={BackgroundVariant.Dots} 
          gap={20} 
          size={1}
          color="hsl(35, 20%, 80%)"
        />
      </ReactFlow>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute top-4 left-4 right-4 md:right-auto z-10"
      >
        <div className="bg-card/95 backdrop-blur border rounded-xl p-4 shadow-lg">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <TreePine className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-display text-xl font-bold">Gia Phả Họ Đinh</h1>
                <p className="text-xs text-muted-foreground">
                  {familyData.members.length} thành viên
                </p>
              </div>
            </div>
            <AddMemberDialog familyData={familyData} onAddMember={onAddMember} />
          </div>
          <SearchBox 
            members={familyData.members} 
            onSelect={handleSearchSelect}
          />
        </div>
      </motion.div>

      {/* Controls */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10"
      >
        <FamilyTreeControls
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onFitView={handleFitView}
          onReset={handleReset}
        />
      </motion.div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="absolute bottom-4 left-4 z-10 hidden md:block"
      >
        <Legend />
      </motion.div>

      {/* Instructions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="absolute bottom-4 right-4 z-10"
      >
        <div className="bg-card/90 backdrop-blur border rounded-lg px-3 py-2 shadow-md flex items-center gap-2">
          <Info className="w-4 h-4 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">
            Click để xem chi tiết • Kéo để di chuyển • Cuộn để zoom
          </span>
        </div>
      </motion.div>

      {/* Person Drawer */}
      <PersonDrawer
        member={selectedMember ?? null}
        familyData={familyData}
        isOpen={drawerOpen}
        onClose={() => {
          setDrawerOpen(false);
          setSelectedMemberId(null);
        }}
        onSelectMember={handleDrawerSelectMember}
      />
    </div>
  );
}

export function FamilyTree() {
  const [familyData, setFamilyData] = useState<FamilyData>(sampleFamilyData);

  const handleAddMember = useCallback((newMember: FamilyMember) => {
    setFamilyData(prev => {
      // Update spouse's spouseIds if selected
      const updatedMembers = prev.members.map(member => {
        if (newMember.spouseIds.includes(member.id)) {
          return {
            ...member,
            spouseIds: [...member.spouseIds, newMember.id],
          };
        }
        return member;
      });

      return {
        members: [...updatedMembers, newMember],
      };
    });
  }, []);

  return (
    <ReactFlowProvider>
      <FamilyTreeInner familyData={familyData} onAddMember={handleAddMember} />
    </ReactFlowProvider>
  );
}

