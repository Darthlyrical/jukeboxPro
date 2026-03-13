import db from "#db/client";

import { createPlaylist } from "#db/queries/playlists";
import { createPlaylistTrack } from "#db/queries/playlists_tracks";
import { createTrack } from "#db/queries/tracks";
import { createUser } from "./queries/users.js";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const user1 = await createUser('hippydippy', 'letmeinnow123');
  const user2 = await createUser('okilydokily', 'boboddy456');

  const tracks = [];
  for (let i = 1; i <= 20; i++) {
    const track = await createTrack(`Track ${i}`, ((i / 2) * 30000));
    tracks.push(track);
  }


  const playlist1 = await createPlaylist(
    `${user1.username}'s playlist`,
    `${user1.username}'s funky jams!`,
    user1.id);
  const playlist2 = await createPlaylist(
    `${user2.username}'s playlist`,
    `${user2.username}'s fresh as heck tunes!`,
    user2.id);

    for (let i = 0; i < 5; i++){
      await createPlaylistTrack(playlist1.id, tracks[i].id);
      await createPlaylistTrack(playlist2.id, tracks[i + 5].id);
    }
}
