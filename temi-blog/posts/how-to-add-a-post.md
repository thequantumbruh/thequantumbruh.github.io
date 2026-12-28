This page is a guide for me, and it doubles as a formatting sample. Delete it once the first real post is up.

## Three steps

1. Write the post in Markdown and save it in the `posts` folder, for example `posts/my-first-post.md`.
2. Add a line to the `posts` list in `content.js`. The `slug` must match the file name without `.md`.
3. Push to GitHub. The post appears as soon as GitHub Pages updates.

```js
{ type: "Technical", slug: "my-first-post", date: "2027-01-10", title: "My First Post",
  desc: "One sentence on what the post is about." }
```

The `desc` is the short summary that appears beside the title when someone hovers over it.

Leave out the `date` and the title is listed as a draft that nobody can open.

## What a post can hold

Text can be **bold**, *italic* or a [link](https://github.com/thequantumbruh). Tables suit measurements:

| Model | Total parameters | Used per token |
|---|---|---|
| Dense | 134M | 134M |
| MoE | 214M | 139M |

> Use a quote for the one sentence a reader should remember.

For a plot, save the image in `posts` and write `![What the plot shows](posts/loss.png)`.
