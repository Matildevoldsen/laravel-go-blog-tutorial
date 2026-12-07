package posts

import (
	"go.laravel.com/head"
	"go.laravel.com/inertia"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type PostFilters struct {
	Query    string `json:"q"`
	Category string `json:"category"`
	Status   string `json:"status"`
}

type PostInput struct {
	Title    string `json:"title"`
	Excerpt  string `json:"excerpt"`
	Body     string `json:"body"`
	Author   string `json:"author"`
	Category string `json:"category"`
	Status   string `json:"status"`
}

func (f *PostInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Title, rule.Required, rule.Max(180)),
		rule.Field(&f.Excerpt, rule.Required, rule.Max(500)),
		rule.Field(&f.Body, rule.Required, rule.Min(10)),
		rule.Field(&f.Author, rule.Required, rule.Max(120)),
		rule.Field(&f.Category, rule.Required, rule.In(models.PostCategories...)),
		rule.Field(&f.Status, rule.Required, rule.In("published", "draft")),
	)
}

func Create(r *web.Request) *web.Response {
	head.Merge(r, head.Head{
		Title:       "New Posts",
		Description: "Write and publish a new blog post.",
	})

	return inertia.Render("Posts/Create", inertia.Props{
		"categories": models.PostCategories,
	})
}
