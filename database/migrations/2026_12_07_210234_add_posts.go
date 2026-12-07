package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func addPosts(ctx context.Context) error {
	return schema.Create(ctx, "posts", func(table *schema.Blueprint) {
		table.ID()
		table.String("title")
		table.String("slug").Unique()
		table.Text("body")
		table.String("author").Length(120)
		table.String("category").Length(60).Default("notes")
		table.Timestamp("published_at")
		table.Timestamps()

		table.Index("category")
		table.Index("published_at")
	})
}
