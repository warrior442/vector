"use client";

import { useStore } from "../store";
import { shallow } from "zustand/shallow";
import { DraggableNode } from "../draggable-node";
import { SubmitButton } from "../submit";
import { nodes } from "./nodes-nav";
import { Card } from "../ui/card";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";
import { HamburgerButton } from "./hamburger-button";

const selector = (state) => ({
  isCustomEdge: state.isCustomEdge,
  isAnimated: state.isAnimated,
  toggleEdgeType: state.toggleEdgeType,
  toggleAnimation: state.toggleAnimation,
});

export const PipelineToolbar = () => {
  const { isCustomEdge, isAnimated, toggleEdgeType, toggleAnimation } =
    useStore(selector, shallow);

  return (
    <Card className="bg-card rounded-b-none py-3 px-4 border-0">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">

          <div className="hidden lg:grid grid-flow-col auto-cols-[minmax(60px,1fr)] gap-2 items-center">
            {nodes.map((node) => (
              <DraggableNode
                key={node.type}
                className="w-full"
                type={node.type}
                label={node.label}
                icon={node.icon}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-6">
          <HamburgerButton />
          <div className="hidden lg:flex items-center gap-4 ">
           
            <SubmitButton className="w-full aspect-square " />
          </div>
        </div>
      </div>
    </Card>
  );
};
