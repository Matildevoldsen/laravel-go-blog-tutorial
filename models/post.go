package models

import (
	"time"

	"go.laravel.com/head"
)

var PostCategories = []string{
	"Engineering",
	"Architecture",
	"Design",
	"Craft",
	"Notes",
}

type Post struct {
	ID          int64      `json:"id"`
	Title       string     `json:"title"`
	Slug        string     `json:"slug"`
	Excerpt     string     `json:"excerpt"`
	Body        string     `json:"body"`
	Author      string     `json:"author"`
	Category    string     `json:"category" db:",default"`
	PublishedAt *time.Time `json:"published_at"`
	CreatedAt   time.Time  `json:"created_at"`
	UpdatedAt   time.Time  `json:"updated_at"`
}

func (Post) RouteKeyName() string {
	return "slug"
}

func (p Post) IsPublished() bool {
	return p.PublishedAt != nil
}

func (p Post) Head() head.Head {
	return head.Head{
		Title:       p.Title,
		Description: p.Excerpt,
		Type:        "article",
	}
}
