package com.devmirror.dto;

import com.devmirror.entity.Category;

/**
 * Data transfer object representing user solved progress for a specific problem category.
 */
public class CategoryProgressResponse {

    private String category;
    private int solved;
    private int total;
    private double percentage;

    public CategoryProgressResponse() {
    }

    public CategoryProgressResponse(String category, int solved, int total, double percentage) {
        this.category = category;
        this.solved = solved;
        this.total = total;
        this.percentage = percentage;
    }

    public static CategoryProgressResponse of(Category category, int solved, int total) {
        double percentage = total > 0 ? Math.round(((double) solved / total) * 1000.0) / 10.0 : 0.0;
        return new CategoryProgressResponse(category.name(), solved, total, percentage);
    }

    public static CategoryProgressResponse of(String categoryName, int solved, int total) {
        double percentage = total > 0 ? Math.round(((double) solved / total) * 1000.0) / 10.0 : 0.0;
        return new CategoryProgressResponse(categoryName, solved, total, percentage);
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public int getSolved() {
        return solved;
    }

    public void setSolved(int solved) {
        this.solved = solved;
    }

    public int getTotal() {
        return total;
    }

    public void setTotal(int total) {
        this.total = total;
    }

    public double getPercentage() {
        return percentage;
    }

    public void setPercentage(double percentage) {
        this.percentage = percentage;
    }
}
