// Videos on the rendoire YouTube channel, newest first. The home page shows the
// first one. To add one: put its thumbnail in src/assets/youtube and add it here.
import type { ImageMetadata } from 'astro';
import gemini from '../assets/youtube/gemini-weights.png';

export interface ChannelVideo {
  id: string;
  title: string;
  desc: string;
  date: string;
  time: string;
  thumb: ImageMetadata;
}

export const channelVideos: ChannelVideo[] = [
  {
    id: '6itcj3SHzjU',
    title: 'A Hacker Copied Gemini’s Code. Was Gemini Stolen?',
    desc: 'The difference between an AI model’s code and its weights, and why the weights are the expensive part.',
    date: '2026-12-30',
    time: '1:44',
    thumb: gemini,
  },
];

export const watchUrl = (v: ChannelVideo) => `https://www.youtube.com/watch?v=${v.id}`;
