package com.overload.dto;

import lombok.Data;

@Data
public class SetDto {
    int reps;
    double weightKg;

    public String toString() {
        return "Reps: " + reps +", Weight" + weightKg;
    }
}
