import { test, equal, db } from "@elements/app";
import { posts } from "#app/shared/services/posts";
import { RankPostsJob } from "#app/jobs/rank-posts";
import { makePost, makeUser } from "#app/shared/testing/fixtures";

test("front page", () => {
  test("lists posts by rank", () => {
    let ada = makeUser("ada");
    let old = makePost(ada.id, ada.handle, "old but loved", 30);
    let fresh = makePost(ada.id, ada.handle, "fresh", 1);
    let hot = makePost(ada.id, ada.handle, "hot", 2);
    db.query`update posts set score = 3 where id = ${fresh.id}`;
    db.query`update posts set score = 12 where id = ${hot.id}`;
    db.query`update posts set score = 20 where id = ${old.id}`;

    new RankPostsJob({}).run();

    let view = posts.view({ userId: ada.id }, { orderBy: "rank desc", limit: 30 });
    equal([...view].map((p) => p.title), ["hot", "fresh", "old but loved"]);
  });
});
