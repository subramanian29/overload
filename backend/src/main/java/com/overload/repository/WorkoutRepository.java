package com.overload.repository;

import com.overload.entity.WorkoutEntity;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface WorkoutRepository extends MongoRepository<WorkoutEntity, String> {}
