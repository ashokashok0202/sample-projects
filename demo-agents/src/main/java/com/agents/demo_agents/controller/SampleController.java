package com.agents.demo_agents.controller;

import com.embabel.agent.api.common.Ai;
import com.embabel.agent.core.AgentPlatform;
import com.embabel.chat.SystemMessage;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class SampleController {

    private final AgentPlatform agentPlatform;
    private final Ai ai;

    public SampleController(AgentPlatform agentPlatform, Ai ai) {
        this.agentPlatform = agentPlatform;
        this.ai = ai;
    }

    @GetMapping("/joke")
    public String getJoke(@RequestParam String topic) {

        return ai.withDefaultLlm()
                .withMessages(new SystemMessage("You are a helpful assistant."))
                .createObject(
                        String.format("Tell me a joke about %s", topic),
                        String.class
                );
    }
}
