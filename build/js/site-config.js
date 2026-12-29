// Display ad unit codes live in build/build.py (AD_UNITS), which writes them into the pages.
window.SITE_CONFIG = {
  gamNetworkCode: "23395801516",                      // Google Ad Manager
  gamDisplayUnits: {                                  // ad position: ad unit code in Ad Manager
    bfg_top: "quizplaya.com_d1",
    bfg_quiz_start: "quizplaya.com_d2",
    bfg_result: "quizplaya.com_d2",
    bfg_quiz_home: "quizplaya.com_d3",
    bfg_content: "quizplaya.com_d3"
  },
  gamRewardedUnit: "quizplaya.com_reward",
  gamInterstitialUnit: "quizplaya.com_inter",
  gamGameInterstitialUnit: "quizplaya.com_inter",
  analyticsId: "",     // "G-XXXXXXXXXX"
  googleAdsId: "",     // "AW-XXXXXXXXXXX"
  rewardCoins: 5       // coins given for a watched rewarded ad
};
