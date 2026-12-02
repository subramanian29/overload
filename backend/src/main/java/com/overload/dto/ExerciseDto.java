package com.overload.dto;

import lombok.Data;

import java.util.List;

@Data
public class ExerciseDto {
    String name;
    List<SetDto> sets;

    public String toString() {
        return "Name: " + name + ", Sets: " + sets;
    }
}
