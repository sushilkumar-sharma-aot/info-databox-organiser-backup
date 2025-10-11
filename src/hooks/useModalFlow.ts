"use client";
import { useState, useCallback } from "react";

export type StepKey = string | null;

interface FlowStep<T> {
  component: React.ComponentType<{
    isOpen: boolean;
    onClose: () => void;
    onNext?: (data?: any) => void;
    onBack?: () => void;
    onConfirm?: (data?: any) => void;
    context: T;
    memberName?: string;
    memberId?: string;
    domain?: string;
    domainId?: string;
  }>;
  next?: (context: T, data?: any) => StepKey;
  back?: (context: T) => StepKey;
}

interface UseModalFlowProps<T> {
  config: Record<string, FlowStep<T>>;
  context: T;
  onComplete?: (data?: any) => void;
}

export function useModalFlow<T>({ config, context, onComplete }: UseModalFlowProps<T>) {
  const [currentStep, setCurrentStep] = useState<StepKey>(null);
  const [flowHistory, setFlowHistory] = useState<StepKey[]>([]);
  const [flowData, setFlowData] = useState<any>({});

  const startFlow = useCallback((step: StepKey) => {
    console.log("🚀 Starting flow at step:", step);
    setCurrentStep(step);
    setFlowHistory([step]);
    setFlowData({});
  }, []);

  const handleNext = useCallback((data?: any) => {
    if (!currentStep) {
      console.warn("⚠️ handleNext called but no currentStep");
      return;
    }
    
    console.log("➡️ handleNext called from step:", currentStep);
    console.log("📦 Data received:", data);
    
    // Merge new data with existing flow data
    const updatedData = { ...flowData, ...data };
    setFlowData(updatedData);
    
    console.log("💾 Updated flow data:", updatedData);
    
    // Get next step from config
    const nextStep = config[currentStep]?.next?.(context, updatedData) ?? null;
    
    console.log("🎯 Next step determined:", nextStep);
    
    if (nextStep) {
      // Move to next step
      setCurrentStep(nextStep);
      setFlowHistory(prev => [...prev, nextStep]);
      console.log("✅ Moving to next step:", nextStep);
    } else {
      // Flow complete
      console.log("🏁 Flow completed");
      setCurrentStep(null);
      setFlowHistory([]);
      setFlowData({});
      onComplete?.(updatedData);
    }
  }, [currentStep, config, context, onComplete, flowData]);

  const handleBack = useCallback(() => {
    if (!currentStep) return;
    
    console.log("⬅️ handleBack called from step:", currentStep);
    
    const backStep = config[currentStep]?.back?.(context);
    
    if (backStep) {
      setCurrentStep(backStep);
      setFlowHistory(prev => prev.slice(0, -1));
    } else {
      // Go to previous step in history
      const prevStep = flowHistory[flowHistory.length - 2];
      if (prevStep) {
        setCurrentStep(prevStep);
        setFlowHistory(prev => prev.slice(0, -1));
      }
    }
  }, [currentStep, config, context, flowHistory]);

  const closeFlow = useCallback(() => {
    console.log("❌ Closing flow");
    setCurrentStep(null);
    setFlowHistory([]);
    setFlowData({});
  }, []);

  return {
    currentStep,
    flowData,
    startFlow,
    handleNext,
    handleBack,
    closeFlow,
    isOpen: !!currentStep,
  };
}