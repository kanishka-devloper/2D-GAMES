(() => {
  "use strict";

  window.LEVEL_CONFIGS = [
    {
      id: 1,
      name: "Reef Awakening",
      difficulty: "Beginner",
      description: "Learn basic energy node connections.",
      nodeConfiguration: {
        nodes: [
          { id: "intake", type: "source", charge: "neutral", x: 0.18, y: 0.5 },
          { id: "junction-a", type: "junction", charge: "neutral", x: 0.4, y: 0.3 },
          { id: "junction-b", type: "junction", charge: "neutral", x: 0.4, y: 0.7 },
          { id: "autoclave", type: "target", charge: "neutral", x: 0.78, y: 0.5 },
        ],
        matchingRule: "any",
      },
      railConfiguration: {
        connections: [
          ["intake", "junction-a"],
          ["intake", "junction-b"],
          ["junction-a", "autoclave"],
          ["junction-b", "autoclave"],
        ],
        maxConnectionsPerNode: 2,
      },
      barrierConfiguration: { enabled: false, barriers: [] },
      initialPressure: 1,
      timeLimit: 120,
      completionRequirements: {
        requiredConnections: 2,
        sterilizationTarget: 100,
      },
    },
    {
      id: 2,
      name: "Charged Currents",
      difficulty: "Easy",
      description: "Manage different energy charges.",
      nodeConfiguration: {
        nodes: [
          { id: "intake", type: "source", charge: "cyan", x: 0.16, y: 0.5 },
          { id: "cyan-junction", type: "junction", charge: "cyan", x: 0.4, y: 0.32 },
          { id: "violet-junction", type: "junction", charge: "violet", x: 0.4, y: 0.68 },
          { id: "autoclave", type: "target", charge: "cyan", x: 0.8, y: 0.5 },
        ],
        matchingRule: "matching-charge-only",
      },
      railConfiguration: {
        connections: [
          ["intake", "cyan-junction"],
          ["intake", "violet-junction"],
          ["cyan-junction", "autoclave"],
          ["violet-junction", "autoclave"],
        ],
        maxConnectionsPerNode: 2,
      },
      barrierConfiguration: { enabled: false, barriers: [] },
      initialPressure: 1,
      timeLimit: 110,
      completionRequirements: {
        requiredConnections: 2,
        sterilizationTarget: 100,
        matchingChargeOnly: true,
      },
    },
    {
      id: 3,
      name: "Pressure Depths",
      difficulty: "Medium",
      description: "Maintain stable pressure and complete sterilization.",
      nodeConfiguration: {
        nodes: [
          { id: "intake", type: "source", charge: "cyan", x: 0.16, y: 0.5 },
          { id: "pressure-valve", type: "regulator", charge: "teal", x: 0.39, y: 0.5 },
          { id: "deep-junction", type: "junction", charge: "cyan", x: 0.61, y: 0.35 },
          { id: "autoclave", type: "target", charge: "cyan", x: 0.82, y: 0.56 },
        ],
        matchingRule: "matching-charge-only",
      },
      railConfiguration: {
        connections: [
          ["intake", "pressure-valve"],
          ["pressure-valve", "deep-junction"],
          ["deep-junction", "autoclave"],
        ],
        maxConnectionsPerNode: 2,
      },
      barrierConfiguration: { enabled: false, barriers: [] },
      initialPressure: 0.62,
      timeLimit: 100,
      completionRequirements: {
        requiredConnections: 3,
        sterilizationTarget: 100,
        pressureRange: [0.45, 0.8],
      },
    },
    {
      id: 4,
      name: "Tidal Barriers",
      difficulty: "Hard",
      description: "Navigate moving underwater barriers.",
      nodeConfiguration: {
        nodes: [
          { id: "intake", type: "source", charge: "cyan", x: 0.15, y: 0.5 },
          { id: "upper-junction", type: "junction", charge: "cyan", x: 0.39, y: 0.3 },
          { id: "lower-junction", type: "junction", charge: "cyan", x: 0.39, y: 0.7 },
          { id: "tide-switch", type: "switch", charge: "teal", x: 0.62, y: 0.5 },
          { id: "autoclave", type: "target", charge: "cyan", x: 0.83, y: 0.5 },
        ],
        matchingRule: "matching-charge-only",
      },
      railConfiguration: {
        connections: [
          ["intake", "upper-junction"],
          ["intake", "lower-junction"],
          ["upper-junction", "tide-switch"],
          ["lower-junction", "tide-switch"],
          ["tide-switch", "autoclave"],
        ],
        maxConnectionsPerNode: 2,
      },
      barrierConfiguration: {
        enabled: true,
        barriers: [
          { id: "tidal-gate-a", path: "upper", period: 4.5, openDuration: 1.6 },
          { id: "tidal-gate-b", path: "lower", period: 5.2, openDuration: 1.8 },
        ],
      },
      initialPressure: 0.78,
      timeLimit: 95,
      completionRequirements: {
        requiredConnections: 4,
        sterilizationTarget: 100,
        barriersMustBeOpen: true,
      },
    },
    {
      id: 5,
      name: "The Final Autoclave",
      difficulty: "Expert",
      description: "Complete the ultimate network challenge.",
      nodeConfiguration: {
        nodes: [
          { id: "intake", type: "source", charge: "cyan", x: 0.12, y: 0.5 },
          { id: "charge-filter", type: "filter", charge: "violet", x: 0.31, y: 0.28 },
          { id: "pressure-valve", type: "regulator", charge: "teal", x: 0.43, y: 0.68 },
          { id: "upper-gate", type: "switch", charge: "cyan", x: 0.62, y: 0.3 },
          { id: "lower-gate", type: "switch", charge: "cyan", x: 0.62, y: 0.7 },
          { id: "autoclave", type: "target", charge: "cyan", x: 0.86, y: 0.5 },
        ],
        matchingRule: "matching-charge-only",
      },
      railConfiguration: {
        connections: [
          ["intake", "charge-filter"],
          ["intake", "pressure-valve"],
          ["charge-filter", "upper-gate"],
          ["pressure-valve", "lower-gate"],
          ["upper-gate", "autoclave"],
          ["lower-gate", "autoclave"],
        ],
        maxConnectionsPerNode: 2,
      },
      barrierConfiguration: {
        enabled: true,
        barriers: [
          { id: "final-gate-a", path: "upper", period: 4, openDuration: 1.2 },
          { id: "final-gate-b", path: "lower", period: 5, openDuration: 1.4 },
          { id: "final-gate-c", path: "center", period: 6, openDuration: 1.5 },
        ],
      },
      initialPressure: 0.55,
      timeLimit: 120,
      completionRequirements: {
        requiredConnections: 5,
        sterilizationTarget: 100,
        matchingChargeOnly: true,
        pressureRange: [0.5, 0.75],
        barriersMustBeOpen: true,
      },
    },
  ];
})();
