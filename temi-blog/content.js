// Everything you update often lives here. Newest entries go first.
const SITE = {
  // Leave a link empty ("") to hide its icon.
  links: {
    github: "https://github.com/thequantumbruh",
    linkedin: "",
    email: "mailto:thequantumbro@gmail.com"
  },

  postTypes: ["Technical", "Reflection", "Article"],

  // A post with a date is live and loads posts/<slug>.md.
  // A post without a date shows as "Drafting" and can't be opened.
  // desc is the short summary that appears when someone hovers over the title
  // (on phones it shows under the title instead).
  posts: [
    { type: "Technical", slug: "where-the-parameters-go", title: "Where the Parameters Go: Dense vs. MoE, Counted by Hand",
      desc: "Counting every parameter in my dense and mixture-of-experts models by hand, and why the router alone takes about 9% of the MoE." },
    { type: "Reflection", slug: "what-i-got-wrong", title: "What I Got Wrong Pretraining a Transformer on One A100",
      desc: "A postmortem of my first pretraining run: two tokenizers that didn't match, a learning rate that never changed, and no held-out split." },
    { type: "Article", slug: "how-to-add-a-post", date: "2026-12-28", title: "How to Add a Post to This Site",
      desc: "A short guide to adding a post to this site, which also shows how posts are formatted." }
  ],

  achievementTypes: ["Models", "Community", "Competitions"],

  // link is optional.
  achievements: [
    { type: "Community", date: "Dec 2026", title: "Volunteer tutor, Data Community UNILAG",
      text: "Joined as a machine learning and AI tutor." },
    { type: "Models", date: "2026", title: "Pretrained a mixture-of-experts language model from scratch", link: "https://github.com/thequantumbruh/TPT",
      text: "214M parameters in total, with 139M used for any one token. Each layer has 4 experts and a learned router that picks 2." },
    { type: "Models", date: "2026", title: "Pretrained a 134M-parameter transformer from scratch", link: "https://github.com/thequantumbruh/TPT",
      text: "Written in PyTorch and trained on about 2B tokens of FineWeb-Edu and Wikipedia on a single A100, with my own 16,384-token tokenizer." }
  ]
};
