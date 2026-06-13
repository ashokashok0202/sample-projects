package com.agents.demo_agents.model;

import java.util.List;

public record AgentResponse(
        String agentName,
        String response,
        List<String> actionsExecuted
) {}
