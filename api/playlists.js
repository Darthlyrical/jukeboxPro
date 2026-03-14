import express from "express";
const router = express.Router();
export default router;

import {
  createPlaylist,
  getPlaylistById,
  getPlaylistByUserID, 
} from "#db/queries/playlists";
import { createPlaylistTrack } from "#db/queries/playlists_tracks";
import { getTracksByPlaylistId } from "#db/queries/tracks";
import requireUser from "#middleware/requireUser";
import requireBody from "#middleware/requireBody";


router.use(requireUser);

router.get("/", async (req, res) => {
  const playlists = await getPlaylistByUserID(req.user.id);
  res.send(playlists);
});

router.post("/", requireBody(['name','description']), async (req, res) => {
  const { name, description } = req.body;
  console.log(req.body);
  
  const playlist = await createPlaylist(name, description, req.user.id);
  console.log(playlist);
  
  res.status(201).send(playlist);
});

router.param("id", async (req, res, next, id) => {
  const playlist = await getPlaylistById(id);
  if (!playlist) return res.status(404).send("Playlist not found.");

  req.playlist = playlist;
  next();
});

router.get("/:id", (req, res) => {
  // console.log(req)
  if(req.playlist.user_id !== req.user.id){
    return res.status(403).send('You trippen. You do not own this.')
  }
  res.send(req.playlist);
  

});

router.get("/:id/tracks", async (req, res) => {
  if(req.playlist.user_id !== req.user.id){
    return res.status(403).send('You trippen. You do not own this.')
  }
  const tracks = await getTracksByPlaylistId(req.playlist.id);
  
  console.log(tracks)
  res.send(tracks);
});

router.post("/:id/tracks", requireBody([ 'trackId' ]),
async (req, res) => {
  if(req.playlist.user_id !== req.user.id){
    return res.status(403).send('You trippen. You do not own this.')
  }
  
  const playlistTrack = await createPlaylistTrack(req.playlist.id, req.body.trackId);
  res.status(201).send(playlistTrack);
});
