//======================================================
// https://github.com/swevans/unmute/blob/master/dev/src/unmute.ts#L191
//======================================================
/**
 * A very short bit of silence to be played with <audio>, which forces AudioContext onto the audio channel.
 * NOTE: The silence MP3 must be high quality, when web audio sounds are played in parallel the web audio sound is mixed to match the bitrate of the html sound.
 * This file is 0.01 seconds of silence VBR220-260 Joint Stereo 859B
 * The str below is a "compressed" version using poor mans huffman encoding, saves about 0.5kb
 */
const silence =
  "data:audio/mpeg;base64,//uQx" +
  "A".repeat(23) +
  "WGluZwAAAA8AAAACAAACcQCA" +
  "gICA".repeat(16) +
  "/".repeat(66) +
  "8AAABhTEFNRTMuMTAwA8MAAAAAAAAAABQgJAUHQQAB9AAAAnGMHkkI" +
  "A".repeat(320) +
  "//sQxAADgnABGiAAQBCqgCRMAAgEAH" +
  "/".repeat(15) +
  "7+n/9FTuQsQH//////2NG0jWUGlio5gLQTOtIoeR2WX////X4s9Atb/JRVCbBUpeRUq" +
  "/".repeat(18) +
  "9RUi0f2jn/+xDECgPCjAEQAABN4AAANIAAAAQVTEFNRTMuMTAw" +
  "V".repeat(97) +
  "Q==";

export default silence;