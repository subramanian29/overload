package com.overload.entity;

import com.overload.dto.ExerciseDto;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDate;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document("workouts")
public class WorkoutEntity {
    @Id
    private String id;
    @NotNull
    private LocalDate date;
    @NotBlank
    private String type;
    private String title;
    private String notes;
    private List<ExerciseDto> exercises;

    public String toString() {
        return "Date: " + date + ", Type: " + type + ", Title: " + title + ", Notes: " + notes
                + ", Exercises " +  exercises;
    }
}
