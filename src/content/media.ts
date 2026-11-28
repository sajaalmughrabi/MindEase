import type { StaticImageData } from "next/image";
import type { Locale } from "@/i18n/config";
import type { CategoryId } from "@/content/library/types";

import beachSunset from "@/assets/media/beach-sunset.jpg";
import blueSunrise from "@/assets/media/blue-sunrise.jpg";
import cirrusSky from "@/assets/media/cirrus-sky.jpg";
import fernLeaves from "@/assets/media/fern-leaves.jpg";
import libraryShelves from "@/assets/media/library-shelves.jpg";
import meadow from "@/assets/media/meadow.jpg";
import mistyForest from "@/assets/media/misty-forest.jpg";
import mountainLake from "@/assets/media/mountain-lake.jpg";
import raindropsGlass from "@/assets/media/raindrops-glass.jpg";
import starrySky from "@/assets/media/starry-sky.jpg";
import wadiRum from "@/assets/media/wadi-rum.jpg";

/**
 * Media registry: every photo and video used in MindEase is declared here, with its source and
 * license, so pages never hard-code media URLs and the credits list stays complete.
 *
 * All files are self-hosted (photos in src/assets/media, served through next/image; videos in
 * public/media/video), so viewing them makes no request to any third party. Every item below was
 * checked on Wikimedia Commons before download: CC0 1.0 (public domain dedication), file reachable.
 */

export interface MediaCredit {
  /** Title of the original file. */
  title: string;
  author: string;
  license: "CC0 1.0";
  /** The original file's page, where the license can be verified. */
  sourceUrl: string;
}

export interface PhotoMedia {
  id: PhotoId;
  image: StaticImageData;
  alt: Record<Locale, string>;
  credit: MediaCredit;
}

export interface VideoMedia {
  id: VideoId;
  /** WebM (VP9, 480p). */
  src: string;
  poster: string;
  durationSeconds: number;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  /**
   * False for silent-intent nature footage. If a video with speech is ever added, it must ship
   * WebVTT captions for each locale before it can be listed here.
   */
  hasSpeech: false;
  credit: MediaCredit;
}

export type PhotoId =
  | "beachSunset"
  | "blueSunrise"
  | "cirrusSky"
  | "fernLeaves"
  | "libraryShelves"
  | "meadow"
  | "mistyForest"
  | "mountainLake"
  | "raindropsGlass"
  | "starrySky"
  | "wadiRum";

export type VideoId = "calmLake" | "flowingStream";

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file.replace(/ /g, "_")}`;

export const photos: Record<PhotoId, PhotoMedia> = {
  mountainLake: {
    id: "mountainLake",
    image: mountainLake,
    alt: {
      en: "A still mountain lake reflecting white clouds and autumn-coloured slopes.",
      ar: "بحيرة جبلية هادئة تنعكس على سطحها الغيوم البيضاء والمنحدرات بألوان الخريف.",
    },
    credit: { title: "Clouds mirrored in a mountain lake (Unsplash).jpg", author: "Ales Krivec", license: "CC0 1.0", sourceUrl: commons("Clouds mirrored in a mountain lake (Unsplash).jpg") },
  },
  mistyForest: {
    id: "mistyForest",
    image: mistyForest,
    alt: {
      en: "Soft mist drifting over a green, forested mountain slope.",
      ar: "ضباب خفيف ينساب فوق منحدر جبلي تكسوه الأشجار الخضراء.",
    },
    credit: { title: "Misty coniferous forest on a slope (Unsplash).jpg", author: "Jon Flobrant", license: "CC0 1.0", sourceUrl: commons("Misty coniferous forest on a slope (Unsplash).jpg") },
  },
  wadiRum: {
    id: "wadiRum",
    image: wadiRum,
    alt: {
      en: "Sandstone mountains and red sand under a clear blue sky in Wadi Rum, Jordan.",
      ar: "جبال من الحجر الرملي ورمال حمراء تحت سماء زرقاء صافية في وادي رم بالأردن.",
    },
    credit: { title: "Wadi rum desert.jpg", author: "Peter Chisholm", license: "CC0 1.0", sourceUrl: commons("Wadi rum desert.jpg") },
  },
  starrySky: {
    id: "starrySky",
    image: starrySky,
    alt: {
      en: "A night sky full of stars above dark mountain ridges.",
      ar: "سماء ليلية مليئة بالنجوم فوق قمم جبلية داكنة.",
    },
    credit: { title: "Starry sky over the Tatras (Unsplash).jpg", author: "Štefan Štefančík", license: "CC0 1.0", sourceUrl: commons("Starry sky over the Tatras (Unsplash).jpg") },
  },
  raindropsGlass: {
    id: "raindropsGlass",
    image: raindropsGlass,
    alt: {
      en: "Raindrops on a pane of glass with soft, blurred colours behind.",
      ar: "قطرات مطر على زجاج تظهر خلفه ألوان ناعمة غير واضحة.",
    },
    credit: { title: "Raindrops on windshield in Kent, Washington.jpg", author: "Roc0ast3r", license: "CC0 1.0", sourceUrl: commons("Raindrops on windshield in Kent, Washington.jpg") },
  },
  cirrusSky: {
    id: "cirrusSky",
    image: cirrusSky,
    alt: {
      en: "A single feather-like white cloud stretched across a blue sky.",
      ar: "غيمة بيضاء رقيقة تشبه الريشة تمتد عبر سماء زرقاء.",
    },
    credit: { title: "Quill-shaped cirrus cloud.jpg", author: "W.carter", license: "CC0 1.0", sourceUrl: commons("Quill-shaped cirrus cloud.jpg") },
  },
  fernLeaves: {
    id: "fernLeaves",
    image: fernLeaves,
    alt: {
      en: "Close-up of bright green fern leaves.",
      ar: "صورة مقرّبة لأوراق سرخس خضراء زاهية.",
    },
    credit: { title: "Leaves of a green fern.jpg", author: "Joselodos", license: "CC0 1.0", sourceUrl: commons("Leaves of a green fern.jpg") },
  },
  beachSunset: {
    id: "beachSunset",
    image: beachSunset,
    alt: {
      en: "The sun setting over a calm beach, with warm light on the water.",
      ar: "غروب الشمس فوق شاطئ هادئ وضوء دافئ ينعكس على الماء.",
    },
    credit: { title: "Leigh-on-Sea beach sunset (Unsplash).jpg", author: "Joshua Fuller", license: "CC0 1.0", sourceUrl: commons("Leigh-on-Sea beach sunset (Unsplash).jpg") },
  },
  blueSunrise: {
    id: "blueSunrise",
    image: blueSunrise,
    alt: {
      en: "Layers of blue hills fading into the soft light of sunrise.",
      ar: "طبقات من التلال الزرقاء تتلاشى في ضوء الشروق الناعم.",
    },
    credit: { title: "Landscape-sunset-blue-sunrise (23958859769).jpg", author: "www.Pixel.la Free Stock Photos", license: "CC0 1.0", sourceUrl: commons("Landscape-sunset-blue-sunrise (23958859769).jpg") },
  },
  libraryShelves: {
    id: "libraryShelves",
    image: libraryShelves,
    alt: {
      en: "Rows of books on wooden library shelves.",
      ar: "صفوف من الكتب على رفوف مكتبة خشبية.",
    },
    credit: { title: "Library bookshelf.jpg", author: "Mshuang2", license: "CC0 1.0", sourceUrl: commons("Library bookshelf.jpg") },
  },
  meadow: {
    id: "meadow",
    image: meadow,
    alt: {
      en: "A wide green meadow under a bright sky with scattered clouds.",
      ar: "مرج أخضر واسع تحت سماء مشرقة تتناثر فيها الغيوم.",
    },
    credit: { title: "Meadow in Niederfinow 2021-07-17 17.jpg", author: "Leonhard Lenz", license: "CC0 1.0", sourceUrl: commons("Meadow in Niederfinow 2021-07-17 17.jpg") },
  },
};

export const videos: Record<VideoId, VideoMedia> = {
  calmLake: {
    id: "calmLake",
    src: "/media/video/calm-lake-480p.webm",
    poster: "/media/video/calm-lake-poster.jpg",
    durationSeconds: 30,
    title: { en: "A calm lake", ar: "بحيرة هادئة" },
    description: {
      en: "Thirty seconds of still water and distant hills. Let your eyes rest and your breath slow down.",
      ar: "ثلاثون ثانية من الماء الساكن والتلال البعيدة. دع عينيك ترتاحان وأنفاسك تهدأ.",
    },
    hasSpeech: false,
    credit: { title: "Lake Skaha on a Calm Winter Afternoon.webm", author: "Extemporalist", license: "CC0 1.0", sourceUrl: commons("Lake Skaha on a Calm Winter Afternoon.webm") },
  },
  flowingStream: {
    id: "flowingStream",
    src: "/media/video/flowing-stream-480p.webm",
    poster: "/media/video/flowing-stream-poster.jpg",
    durationSeconds: 56,
    title: { en: "A flowing stream", ar: "جدول ماء جارٍ" },
    description: {
      en: "Water moving over stones and plants. Notice the movement, without needing to do anything else.",
      ar: "ماء يجري فوق الحجارة والنباتات. لاحظ الحركة فقط، دون أن تحتاج إلى فعل أي شيء آخر.",
    },
    hasSpeech: false,
    credit: { title: "StreamOfFlowingWater.webm", author: "Patjos.scot", license: "CC0 1.0", sourceUrl: commons("StreamOfFlowingWater.webm") },
  },
};

/** A photo for each Calm & Culture Hub topic. */
export const categoryPhotos: Record<CategoryId, PhotoId> = {
  academic: "libraryShelves",
  sleep: "starrySky",
  stress: "raindropsGlass",
  emotions: "beachSunset",
  selfCare: "fernLeaves",
  social: "meadow",
  stigma: "cirrusSky",
  help: "blueSunrise",
};
