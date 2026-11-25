import type { LibrarySource, LibrarySourceId } from "./types";

/**
 * Calm & Culture Hub references. Each entry was opened and checked on 2026-11-24
 * (title, authors, publication details, and the specific statements articles attribute to it).
 * Articles may only attribute to a source what that source actually reports.
 */
export const librarySources: Record<LibrarySourceId, LibrarySource> = {
  zujCoping: {
    short: "Yehia et al., 2016",
    citation:
      "Yehia, D. B. M., Jacoub, S. M., & Eser, S. M. (2016). Predictors of coping strategies among nursing college students at AL-Zaytoonah University of Jordan. Journal of Education and Practice, 7(15), 149–154.",
    url: "https://eric.ed.gov/?id=EJ1103144",
    kind: "research",
    zuj: true,
  },
  zujSleep: {
    short: "Suleiman et al., 2013",
    citation:
      "Suleiman, K., Yates, B., Jassem, H., Alghabeesh, S., Abu-Shahroor, L., & Ali, R. (2013). Sleep disturbances among Alzaytoonah University students in Jordan. Journal of Natural Sciences Research, 3(12), 39–46.",
    url: "https://iiste.org/Journals/index.php/JNSR/article/view/8506",
    kind: "research",
    zuj: true,
  },
  zujPmr: {
    short: "Toqan et al., 2022",
    citation:
      "Toqan, D., Malak, M. Z., Ayed, A., Fashafsheh, I., Salameh, B., Sarhan, A. L., Azizeh, S., & Batran, A. (2022). Effect of progressive muscle relaxation exercise on anxiety among male nursing students undergoing maternity clinical training. SAGE Open Nursing, 8. https://doi.org/10.1177/23779608221136644",
    url: "https://doi.org/10.1177/23779608221136644",
    kind: "research",
    zuj: true,
  },
  zujActivity: {
    short: "Al-Zaytoonah University, Faculty of Nursing",
    citation:
      "Al-Zaytoonah University of Jordan, Faculty of Nursing. Faculty of Nursing Organizes Interactive Activity to Promote Students’ Mental Health Awareness [Faculty news].",
    url: "https://www.zuj.edu.jo/FAC/Activities.aspx?ID=205",
    kind: "activity",
    zuj: true,
  },
  whoStress: {
    short: "WHO, Stress",
    citation: "World Health Organization. Stress [Questions and answers].",
    url: "https://www.who.int/news-room/questions-and-answers/item/stress",
    kind: "guidance",
    zuj: false,
  },
  whoAnxiety: {
    short: "WHO, Anxiety disorders",
    citation: "World Health Organization. Anxiety disorders [Fact sheet].",
    url: "https://www.who.int/news-room/fact-sheets/detail/anxiety-disorders",
    kind: "guidance",
    zuj: false,
  },
  whoMentalHealth: {
    short: "WHO, Mental health",
    citation: "World Health Organization. Mental health [Fact sheet].",
    url: "https://www.who.int/news-room/fact-sheets/detail/mental-health-strengthening-our-response",
    kind: "guidance",
    zuj: false,
  },
  whoDwm: {
    short: "WHO, 2020",
    citation: "World Health Organization. (2020). Doing what matters in times of stress: An illustrated guide.",
    url: "https://iris.who.int/handle/10665/331901",
    kind: "guidance",
    zuj: false,
  },
};
