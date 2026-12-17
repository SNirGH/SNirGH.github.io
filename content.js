/*
  ============================================================
  EDIT THIS FILE TO UPDATE YOUR SITE. You never need to touch index.html.
  Keep content.js and index.html in the same folder.
  Careful with commas: every entry ends with "," and text stays inside "quotes".
  ============================================================

  ADDING A VIDEO (YouTube, TikTok or Instagram Reels)
  Paste the link into the videos list below. That's all you need:
      { url: "https://www.youtube.com/watch?v=XXXXXXXXXXX" },
      { url: "https://www.tiktok.com/@yourname/video/1234567890123456789" },
      { url: "https://www.instagram.com/reel/XXXXXXXXXXX/" },
  Even shorter, a plain link works:
      "https://youtu.be/XXXXXXXXXXX",

  Use the full TikTok link (the one with /video/ and a number). Short links like
  vm.tiktok.com can't be used. TikTok and Instagram videos play inside the site too,
  and the popup has an "Open on TikTok / Instagram" button.

  What happens automatically:
    - YouTube: the title and thumbnail are pulled in for you.
    - TikTok and Instagram Reels are shown as vertical (9:16) in "Short-form", and so are
      YouTube links containing /shorts/. Everything else goes in "Long-form".
    - Instagram doesn't share titles or thumbnails with websites, and TikTok only sometimes
      does. For those, add a title and a thumbnail yourself (see below), or you'll get a
      plain placeholder card. Thumbnails take two steps and no code:
        1. Screenshot a good frame and save it in a "thumbs" folder next to index.html.
        2. Name it after the video's ID: for TikTok the long number in the link, for
           Instagram the code after /reel/. Example: thumbs/7709306343240322317.jpg
           (.jpg, .png and .webp all work). It is picked up automatically.
      Prefer your own file name? Use the thumbnail option instead:
          { url: "https://www.instagram.com/reel/XXXXXXXXXXX/",
            title: "Behind the scenes", thumbnail: "thumbs/reel1.jpg" },

  Optional extras on any video (add only what you want):
      result: "2.1M views",              a result or stat shown under the title
      note: "Custom map graphics",       one line about your work (long videos only)
      duration: "18:42",                 shown on the thumbnail
      title: "My own title",             overrides the automatic title
      thumbnail: "thumbs/my-thumb.jpg",  your own thumbnail image (needed for Instagram)
      category: "Motion graphics",       puts it in another group (any name works)
      vertical: true,                    forces vertical 9:16 for non-Shorts links

  Videos appear in the order you list them. Groups appear as: Long-form, Short-form,
  Motion graphics, then any custom ones.

  ADDING A TESTIMONIAL
  Copy one line in the testimonials list and change the text. Add as many as you like.
  The strip scrolls automatically, however many there are.
*/

window.SITE = {
  name: "Sharon Nir",
  email: "snir.zero@proton.me",   // the contact form sends here

  // Shown in the footer. Remove or add lines freely.
  // Icons exist for YouTube, X, Instagram, LinkedIn and TikTok; anything else gets a link icon.
  socials: [
    { name: "YouTube",   url: "https://www.youtube.com/@SilverSylphYT" },
    { name: "X",         url: "https://x.com/SilverSylphYT" },
    { name: "LinkedIn",  url: "https://www.linkedin.com/in/sharon-n-4a871321b/" }
  ],

  videos: [
    // ---- Long-form ----
    // Sample entries below have no url yet. Replace each with a real link, e.g.
    // { url: "https://www.youtube.com/watch?v=XXXXXXXXXXX", result: "2.1M views" },
    { title: "How To Die In Dark Souls", url: "https://youtu.be/bJ7yANBazHo", result: "", note: "Gaming Content with SFX, Pacing, Motion Graphics, and Music", duration: "18:42" },
    { title: "I Made a iPhone 18 Ad | Blender", url: "https://youtu.be/cItyUq-DZTc", result: "", note: "Apple-Style Ad Made in Blender", duration: "0:27" },
    { title: "Alaska | Educational", url: "https://youtu.be/qhTfVXhnx3Q", result: "", note: "Educational Content with Sound Design, Pacing, Smooth Cuts, and Music", duration: "1:09" },
    { title: "Color Correction Sample | Portfolio Piece", url: "https://youtu.be/mJp_N3kdY3I", result: "", note: "Color Grading, Audio Normalization", duration: "1:53" },
    { title: "Extreme Biking Interview", url: "https://youtu.be/BRSX5XxcCSU", result: "", note: "Interview, Pacing, B-Roll, Audio Normalization, and Music", duration: "2:01" },
    { title: "Parkour", url: "https://youtu.be/eot6se6NWxw", result: "", note: "High-Energy, Music", duration: "1:20" },

    // ---- Short-form (use /shorts/ links, or add vertical: true) ----
    { title: "Retail vs. Forever WOW", url: "https://www.tiktok.com/@luckyayce/video/7709306343240322317", vertical: true, result: "Most Popular Short", duration: "1:23" },
    { title: "Hairless Cat, Sensitive Tummy?", url: "https://www.instagram.com/reel/Df75CFKTgTx", vertical: true, result: "", duration: "0:54" },
    { title: "What a way to go out...", url: "https://youtube.com/shorts/5iAXF9qMeXY", vertical: true, result: "", duration: "0:17" },
    // ---- Motion graphics ----
  ],

  testimonials: [
    { quote: "Your edit became my highest-viewed TikTok clip out of my entire profile", name: "Lucky Ayce", role: "Video Editor" },
    { quote: "Professional, quick, and good communication and good work. would definitely recommended.", name: "Adley A.", role: "Video Editor" },
    // { quote: "Your next testimonial here.", name: "Name", role: "Channel or company" },
  ]
};
