package com.overload.controller;

import com.overload.entity.WorkoutEntity;
import com.overload.repository.WorkoutRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;


@Slf4j
@RestController
@RequestMapping("/api/workouts")
public class WorkoutController {

    private final WorkoutRepository repo;
    public WorkoutController(WorkoutRepository repo) { this.repo = repo; }

    @GetMapping
    public List<WorkoutEntity> all() { return repo.findAll(Sort.by(Sort.Direction.DESC, "date")); }

    @PostMapping
    public WorkoutEntity create(@RequestBody WorkoutEntity w) {
        log.info("Workout Request - {}", w);
        return repo.save(w);
    }

    @PutMapping("/{id}")
    public WorkoutEntity update(@PathVariable String id, @RequestBody WorkoutEntity w) {
        if (!repo.existsById(id)) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        return repo.save(w);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }




}
