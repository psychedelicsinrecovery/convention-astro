// The 2026 recording rasters, in the pixel-art style Littlebird first drew and the fellowship's trusted servants chose to keep.
// The shelf copies live
// in /assets (repo root, for the fellowship to browse); these imports pick them up at
// build time and emit optimized hashed copies.
import ytOpening from "../../assets/images_2026-10-19_12.22AM/generated_c7d13309-13e4-43ee-9790-f802edebfb58.png?url";
import ytJourneys from "../../assets/images_2026-10-19_12.22AM/generated_d2f3f399-5dd2-4d77-8c41-96b6c16bb39f.png?url";
import ytRecovery from "../../assets/images_2026-10-19_12.22AM/generated_f46da384-4406-4d41-bb91-cc39bd152bd6.png?url";
import ytSteps from "../../assets/images_2026-10-19_12.22AM/generated_7e1cc124-6f79-4b25-946a-d74767990f99.png?url";

// The facts of PIR®'s Inaugural Convention, kept in one place so every page tells the same story.
// Sources: psychedelicsinrecovery.org/convention-2026/, the schedule page, and the service site.

export const SITE = "https://www.psychedelicsinrecovery.org";
export const SERVICE = "https://service.psychedelicsinrecovery.org";
export const HUB = "https://psychedelicsinrecovery.github.io";
export const GALLERY_REPO = HUB + "/gallery";
// The convention's full album: its own page in the fellowship's gallery. This site's gallery page previews the
// same album, read from the same photos.json.
export const FULL_ALBUM = GALLERY_REPO + "/?album=convention-2026";

// The 2026 recordings: one raster per session, in the pixel-art style the trusted servants chose to keep
// (sunset over the mountains, the eye-in-diamond). The playlist link is a
// placeholder until the Convention playlist lands - it points at the channel.
export const ytPlaylist = "https://www.youtube.com/@Psychedelicsinrecovery";
export const ytVideos = [
  { id: "2CsPW-uXONA", title: "Opening Ceremony", blurb: "Ten years, one room, the circle opens", img: ytOpening },
  { id: "n-idVze5SvI", title: "PATA Film: Journeys", blurb: "A film for the circle, by the fellowship", img: ytJourneys },
  { id: "02lXUtyqIWY", title: "Defining Your Own Recovery", blurb: "What recovery means when you define it yourself", img: ytRecovery },
  { id: "re04M3N0Q9Y", title: "Steps Workshop", blurb: "The Steps, taken together", img: ytSteps },
];

export const convention = {
  title: "The Inaugural PIR® Convention",
  subtitle: "Psychedelics In Recovery™ – PIR®",
  dates: "October 8–11, 2026",
  venue: "The Alliance Center, Denver, Colorado",
  anniversary:
    "Ten years of PIR®: the fellowship's first gathering, held in its anniversary year.",
  tagline: "Integrating psychedelics into recovery — together, in person at last.",
  photosNote:
    "Photos are shared with the fellowship's consent: each one is shown only once its yes is recorded. Anyone in a photo can ask for it to be taken down, and no reason is needed: type /techcom in PIR®'s Discord, open an issue on the gallery's GitHub, or tell a trusted servant.",
};

// The four days, as they actually ran. PDF programs are the canonical detail; these cards link to them.
export const days = [
  {
    day: "Thursday",
    date: "October 8",
    label: "Arrivals & evening dinners",
    summary:
      "The fellowship arrives in Denver. Two welcome dinners hosted by trusted servants: Boulder (Avanti Food & Beverage) and Denver (Denver Milk Market).",
    pdf: {
      href: SERVICE + "/wp-content/uploads/2026/10/PIR_Offsite_Agenda_All_Days_-1.pdf",
      label: "Off-site agenda (all days) · PDF",
    },
  },
  {
    day: "Friday",
    date: "October 9",
    label: "Opening day",
    summary:
      "Registration, the Opening Ceremony, and the first panels and groups across the Alliance Center's floors.",
    pdf: {
      href: SITE + "/wp-content/uploads/2026/10/PIR-Convention-Friday-1.pdf",
      label: "Friday program · PDF",
    },
  },
  {
    day: "Saturday",
    date: "October 10",
    label: "Main conference day",
    summary:
      "The fullest day: panels and groups, movement and sound, zen and art, workshops and fellowship on every floor.",
    pdf: {
      href: SERVICE + "/wp-content/uploads/2026/10/PIR_Saturday_Flyer_2.pdf",
      label: "Saturday program · PDF",
    },
  },
  {
    day: "Sunday",
    date: "October 11",
    label: "Closing day",
    summary:
      "Closing panels, the networking dinner, and the fellowship night out at Meow Wolf (7:40–10 PM).",
    pdf: {
      href: SERVICE + "/wp-content/uploads/2026/10/PIR_Sunday_Flyer_2pdf.pdf",
      label: "Sunday program · PDF",
    },
  },
];

// What happened, in plain words. Grows as the write-ups land in the AstroLog.
type Highlight = { icon: string; title: string; body: string; link?: { href: string; label: string }; more?: { href: string; label: string }[] };

export const highlights: Highlight[] = [
  {
    icon: "cake",
    title: "Ten years, and the first time in one room",
    body: "PIR® turned ten in 2026, and the fellowship gathered in person for the very first time — members from across the country and overseas, many who had only ever known each other through a screen.",
  },
  {
    icon: "book-open",
    title: "A new book was announced",
    body: "\"Living Psychedelic Sober\" was announced at the Convention by the new book subcommittee — a literature milestone for the fellowship, now on the 12-Step pages of the website.",
  },
  {
    icon: "video-camera",
    title: "The whole convention was streamed",
    body: "Every main-session day was streamed to the PIR® YouTube channel so members at home could sit in the circle. The recordings live on the channel.",
    link: { href: "https://www.youtube.com/@Psychedelicsinrecovery", label: "Watch the recordings on YouTube" },
    more: [{ href: ytPlaylist, label: "Jump to the Convention playlist" }],
  },
  {
    icon: "hand-heart",
    title: "Scholarships carried people here",
    body: "A virtual pass and a scholarship fund (with an Etheridge Foundation match) meant cost was never the reason to miss the circle.",
  },
  {
    icon: "images",
    title: "The gallery is growing",
    body: "Photos from Denver are being gathered into the fellowship's own gallery — kept on GitHub, free and permanent, credited first name and last initial. Add yours from any browser with the walkthrough.",
  },
  {
    icon: "calendar-blank",
    title: "The story continues in 2027",
    body: "The Inaugural was not a one-off — it was the first page of a tradition. The 2027 Convention is to be announced, and this site will carry its story as it takes shape.",
  },
];

// The ways around, for the cross-links the WordPress hub page and this site share.
export const links = {
  landing: { href: SITE + "/convention-2026/", label: "2026 PIR® Convention", note: "The announcement and event page on psychedelicsinrecovery.org" },
  schedule: { href: SITE + "/convention-2026-schedule/", label: "Schedule & Program", note: "Day cards and printable PDF programs" },
  liveStream: { href: SITE + "/convention-live-stream/", label: "Live Stream", note: "Streaming schedule and the recorded sessions" },
  virtualPass: { href: SITE + "/product/pir-2026-convention-virtual-pass/", label: "Virtual Pass", note: "The at-home pass for the main sessions" },
  committee: { href: SERVICE + "/convention-committee/", label: "Convention Committee", note: "The trusted servants who built this" },
  album: { href: FULL_ALBUM, label: "The Convention Album", note: "The full album, in the fellowship's own gallery" },
  youtube: { href: "https://www.youtube.com/@Psychedelicsinrecovery", label: "PIR® on YouTube", note: "Recorded sessions and more" },
  astrolog: { href: HUB + "/changelog-astro-public/", label: "The PIR® AstroLog", note: "The fellowship's public changelog" },
  donate: { href: SITE + "/7th-tradition/", label: "7th Tradition", note: "Keep the fellowship self-supporting" },
  events: { href: SITE + "/events/", label: "Events", note: "The PIR® events calendar" },
};

// Events past and future. Past events keep their record here even as the calendar moves on.
export const events = [
  {
    title: "2026 PIR® Inaugural Convention",
    when: "October 8–11, 2026",
    where: "The Alliance Center, Denver, Colorado",
    status: "past" as const,
    kind: "Convention",
    body: "The first PIR® Convention — four days of panels, groups, workshops, movement and fellowship in the anniversary year. Streamed for members at home; photos gathered into the fellowship gallery.",
    hrefs: [
      { href: SITE + "/convention-2026/", label: "Convention page" },
      { href: SITE + "/convention-2026-schedule/", label: "Schedule" },
      { href: SITE + "/convention-live-stream/", label: "Live stream" },
    ],
  },
  {
    title: "2025 Psychedelic Science Conference",
    when: "June 2025",
    where: "Denver, Colorado",
    status: "past" as const,
    kind: "Presence",
    body: "PIR® held space inside the psychedelic science world — meetings and community for members in recovery attending the conference.",
    hrefs: [{ href: SITE + "/psychedelic-science-conference-2025/", label: "Recap" }],
  },
  {
    title: "The 2027 Convention",
    when: "To be announced",
    where: "To be announced",
    status: "future" as const,
    kind: "Convention",
    body: "The first one was always going to be followed by a second. Watch this page and the announcements for dates and the city.",
    hrefs: [],
  },
];
