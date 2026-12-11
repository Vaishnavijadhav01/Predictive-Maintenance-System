
package com.predictive.maintenance.controller;

import com.predictive.maintenance.entity.Machine;
import com.predictive.maintenance.repository.MachineRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/machines")
@CrossOrigin(origins = "http://localhost:5173")
public class MachineController {

    @Autowired
    private MachineRepository machineRepository;

    // GET: Get all machines
    @GetMapping
    public List<Machine> getAllMachines() {
        return machineRepository.findAll();
    }

    // GET: Get machine by ID
    @GetMapping("/{id}")
    public ResponseEntity<Machine> getMachineById(@PathVariable Long id) {
        return machineRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST: Add new machine
    @PostMapping
    public ResponseEntity<?> addMachine(@RequestBody Machine machine) {
        if (machine.getMachineCode() == null ||
                machine.getMachineCode().isBlank()) {
            return ResponseEntity.badRequest()
                    .body("Machine code is required");
        }

        if (machineRepository.existsByMachineCode(machine.getMachineCode())) {
            return ResponseEntity.badRequest()
                    .body("Machine code already exists");
        }

        Machine savedMachine = machineRepository.save(machine);
        return ResponseEntity.ok(savedMachine);
    }

    // PUT: Update machine
    @PutMapping("/{id}")
    public ResponseEntity<Machine> updateMachine(
            @PathVariable Long id,
            @RequestBody Machine updatedMachine) {

        return machineRepository.findById(id).map(machine -> {
            machine.setMachineCode(updatedMachine.getMachineCode());
            machine.setMachineName(updatedMachine.getMachineName());
            machine.setPlant(updatedMachine.getPlant());
            machine.setTemperature(updatedMachine.getTemperature());
            machine.setVibration(updatedMachine.getVibration());
            machine.setRotationalSpeed(updatedMachine.getRotationalSpeed());
            machine.setHealthScore(updatedMachine.getHealthScore());
            machine.setFailureRisk(updatedMachine.getFailureRisk());
            machine.setStatus(updatedMachine.getStatus());

            return ResponseEntity.ok(machineRepository.save(machine));
        }).orElse(ResponseEntity.notFound().build());
    }

    // DELETE: Delete machine
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMachine(@PathVariable Long id) {
        if (!machineRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        machineRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
