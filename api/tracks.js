import express from "express";
const router = express.Router();
export default router;

import { getTracks, getTrackById } from "#db/queries/tracks";
import { getPlaylistWithTrackId } from "#db/queries/playlists";
import requireUser from "#middleware/requireUser";


router.get("/", async (req, res) => {
  const tracks = await getTracks();
  res.send(tracks);
});

router.param('id', async (req, res, next, id) => {
  const track = await getTrackById(id);
  if (!track) return res.status(404).send("Track not found.");
  console.log('track return in param router', track)
  req.track = track;
  next();
})

router.get("/:id", async (req, res) => {
  res.send(req.track);
});

router.get('/:id/playlists', requireUser, async (req, res) => {
  const tracks = await getPlaylistWithTrackId(req.track.id,req.user.id);
  console.log('testing', tracks);
  res.send(tracks);
})
