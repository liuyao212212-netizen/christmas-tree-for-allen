/**
 * Asset Configuration
 * 
 * Centralized asset path management for the application.
 * Follows architecture pattern: no hardcoded paths in components.
 */

/**
 * Memory type definition
 * Represents a memory item with both image and optional video
 */
export type Memory = {
  id: string;
  image: string;
  video: string | null;
};

export const ASSET_CONFIG = {
  /**
   * Audio assets
   */
  audio: {},
  /**
   * Font assets
   */
  fonts: {
    star: '/fonts/MerryChristmasStar-dJnR.ttf',
    flake: '/fonts/MerryChristmasFlake-mJY9.ttf',
    scatter: '/fonts/SairaStencilOne-Regular.ttf',
    chinese: '/fonts/WDXLLubrifontSC-Regular.ttf',
  },
  /**
   * Placeholder images
   */
  placeholders: {
    photoSeed: 'https://picsum.photos/seed/{seed}/300/360',
  },

  /**
   * Memories array
   * Contains all photo/video pairs from public/photos directory
   */
  memories: [
    {
      id: 'rose-allen-01',
      image: '/photos/rose-allen-01.webp',
      video: null,
    },
    {
      id: 'rose-allen-02',
      image: '/photos/rose-allen-02.webp',
      video: null,
    },
    {
      id: 'rose-allen-03',
      image: '/photos/rose-allen-03.webp',
      video: null,
    },
    {
      id: 'rose-allen-04',
      image: '/photos/rose-allen-04.webp',
      video: null,
    },
    {
      id: 'rose-allen-05',
      image: '/photos/rose-allen-05.webp',
      video: null,
    },
    {
      id: 'rose-allen-06',
      image: '/photos/rose-allen-06.webp',
      video: null,
    },
    {
      id: 'rose-allen-07',
      image: '/photos/rose-allen-07.webp',
      video: null,
    },
    {
      id: 'rose-allen-08',
      image: '/photos/rose-allen-08.webp',
      video: null,
    },
    {
      id: 'rose-allen-09',
      image: '/photos/rose-allen-09.webp',
      video: null,
    },
    {
      id: 'rose-allen-10',
      image: '/photos/rose-allen-10.webp',
      video: null,
    },
  ] as readonly Memory[]
} as const;
