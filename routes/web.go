package routes

import (
	"app/handlers/Home"
	"app/handlers/posts"
	"net/http"

	"go.laravel.com/config"
	"go.laravel.com/routing"
	"go.laravel.com/web"
)

func Web(route *routing.Router, cfg *config.Config) {
	route.Get("/", Home.Show).Name("Home")

	route.Resource("posts", routing.Resource{
		Create: posts.Create,
	})
	route.Fallback(func(*web.Request) *web.Response {
		return web.Abort(http.StatusNotFound)
	})
}
