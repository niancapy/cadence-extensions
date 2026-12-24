# Keiyoushi → Cadence Spec v2

Upstream 216ab6d473dc983c386965e5124ccc1d61b777c2

Scanned 1743 packages and 2844 sources.
Passed 929 plugins across 533 packages. Tier 1 multisrc 561, Tier 2 transpiled 350, zh-template 18.
zh 55/110 (50.0%), zh including variants 67/144 (46.5%), src/zh packages 50/84 (59.5%).

Pass means syntax, VM load, manifest, exports and digest checks. Website compatibility requires per-site testing.

| themes | Count |
| --- | ---: |
| madara | 168 |
| mangathemesia | 93 |
| hentaihand | 53 |
| galleryadults | 37 |
| zeistmanga | 26 |
| keyoapp | 16 |
| mangacatalog | 16 |
| mangaverse | 15 |
| yiimadara | 12 |
| yiimanga | 12 |
| foolslide | 11 |
| pizzareader | 8 |
| zinmangaart | 8 |
| masonry | 7 |
| crunchyscanst | 7 |
| uzaymanga | 7 |
| guya | 6 |
| solomanga | 6 |
| mccms | 6 |
| mmrcms | 3 |
| manga18 | 3 |
| goda | 3 |
| mangareader | 3 |
| liliana | 3 |
| vercomics | 3 |
| zmanga | 3 |
| rawspa | 3 |
| wpcomics | 3 |
| sinmh | 3 |
| fansubscat | 2 |
| mangadventure | 2 |
| bakkin | 2 |
| heancms | 2 |
| gattsu | 2 |
| multichan | 2 |
| dm5 | 2 |
| mmlook | 2 |
| monochrome | 1 |
| mangotheme | 1 |

| blockedPackages | Count |
| --- | ---: |
| native_bitmap_descramble | 150 |
| blocked_webview | 49 |
| blocked_image_crypto | 35 |
| blocked_bitmap_drm | 29 |
| blocked_dynamic_js | 8 |
| blocked_antibot_pow | 6 |
| blocked_signed_reader | 3 |

| blocked | Count |
| --- | ---: |
| native_bitmap_descramble | 260 |
| blocked_image_crypto | 154 |
| blocked_webview | 102 |
| blocked_bitmap_drm | 34 |
| blocked_antibot_pow | 32 |
| blocked_signed_reader | 25 |
| blocked_dynamic_js | 12 |

| manual | Count |
| --- | ---: |
| unresolved_search_request | 607 |
| custom_interceptor_or_protocol | 297 |
| custom_kotlin_override | 126 |
| unresolved_selectors | 76 |
| unsupported_theme | 74 |
| unresolved_json_mapping | 48 |
| unsupported_crypto_flow | 38 |
| requires_session | 11 |
| custom_post_body | 8 |
| custom_page_logic | 7 |
| access_challenge | 4 |

## Source diagnostics

| Module | Language | Source ID | Theme | Tier | Status | Reason | Location |
| --- | --- | --- | --- | --- | --- | --- | --- |
| src/all/achymanga | es | 9124545289113350724 |  |  | blocked | native_bitmap_descramble | src/all/achymanga/src/eu/kanade/tachiyomi/extension/all/achymanga/AchyManga.kt:3 |
| src/all/achymanga | en | 2311891545723109443 |  |  | blocked | native_bitmap_descramble | src/all/achymanga/src/eu/kanade/tachiyomi/extension/all/achymanga/AchyManga.kt:3 |
| src/all/ahrigallery | all | 6328598225352606131 |  |  | manual | unresolved_search_request | src/all/ahrigallery/src/eu/kanade/tachiyomi/extension/all/ahrigallery/AhriGallery.kt:8 |
| src/all/ahrigallery | ja | 1960348568282192357 |  |  | manual | unresolved_search_request | src/all/ahrigallery/src/eu/kanade/tachiyomi/extension/all/ahrigallery/AhriGallery.kt:8 |
| src/all/ahrigallery | en | 4258304358617590905 |  |  | manual | unresolved_search_request | src/all/ahrigallery/src/eu/kanade/tachiyomi/extension/all/ahrigallery/AhriGallery.kt:8 |
| src/all/ahrigallery | zh | 1372423715108515770 |  |  | manual | unresolved_search_request | src/all/ahrigallery/src/eu/kanade/tachiyomi/extension/all/ahrigallery/AhriGallery.kt:8 |
| src/all/ahrigallery | ko | 2272968505628123821 |  |  | manual | unresolved_search_request | src/all/ahrigallery/src/eu/kanade/tachiyomi/extension/all/ahrigallery/AhriGallery.kt:8 |
| src/all/ahrigallery | es | 2856239890980432357 |  |  | manual | unresolved_search_request | src/all/ahrigallery/src/eu/kanade/tachiyomi/extension/all/ahrigallery/AhriGallery.kt:8 |
| src/all/ahrigallery | ru | 4329145079584492278 |  |  | manual | unresolved_search_request | src/all/ahrigallery/src/eu/kanade/tachiyomi/extension/all/ahrigallery/AhriGallery.kt:8 |
| src/all/ahrigallery | pt-BR | 3048011790006528311 |  |  | manual | unresolved_search_request | src/all/ahrigallery/src/eu/kanade/tachiyomi/extension/all/ahrigallery/AhriGallery.kt:8 |
| src/all/ahrigallery | fr | 5937177378021211964 |  |  | manual | unresolved_search_request | src/all/ahrigallery/src/eu/kanade/tachiyomi/extension/all/ahrigallery/AhriGallery.kt:8 |
| src/all/ahrigallery | it | 4379891807461663275 |  |  | manual | unresolved_search_request | src/all/ahrigallery/src/eu/kanade/tachiyomi/extension/all/ahrigallery/AhriGallery.kt:8 |
| src/all/ahrigallery | th | 3829920968364015322 |  |  | manual | unresolved_search_request | src/all/ahrigallery/src/eu/kanade/tachiyomi/extension/all/ahrigallery/AhriGallery.kt:8 |
| src/all/ahrigallery | vi | 5024798663886457296 |  |  | manual | unresolved_search_request | src/all/ahrigallery/src/eu/kanade/tachiyomi/extension/all/ahrigallery/AhriGallery.kt:8 |
| src/all/ahrigallery | de | 4412688559575210949 |  |  | manual | unresolved_search_request | src/all/ahrigallery/src/eu/kanade/tachiyomi/extension/all/ahrigallery/AhriGallery.kt:8 |
| src/all/ahrigallery | pl | 7827272650923841198 |  |  | manual | unresolved_search_request | src/all/ahrigallery/src/eu/kanade/tachiyomi/extension/all/ahrigallery/AhriGallery.kt:8 |
| src/all/ahrigallery | hu | 8915550428254109518 |  |  | manual | unresolved_search_request | src/all/ahrigallery/src/eu/kanade/tachiyomi/extension/all/ahrigallery/AhriGallery.kt:8 |
| src/all/ahrigallery | nl | 9085357847141928759 |  |  | manual | unresolved_search_request | src/all/ahrigallery/src/eu/kanade/tachiyomi/extension/all/ahrigallery/AhriGallery.kt:8 |
| src/all/airibox | all | 8745980356692752458 |  |  | manual | unresolved_search_request | src/all/airibox/src/eu/kanade/tachiyomi/extension/all/airibox/Airibox.kt:8 |
| src/all/akuma | all | 1843646695111412994 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | en | 8524619729907384865 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | id | 1707768678643970514 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | jv | 3825200464570758229 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | ca | 186393818771246102 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | ceb | 5014742859693294263 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | cs | 3989593922015638091 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | da | 5988433661218368889 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | de | 8524245811050879736 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | et | 8167173986295647123 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | es | 5371778608318819884 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | eo | 77326570497325152 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | fr | 9222445553932717105 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | it | 5085561039221748061 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | hi | 1099564256126272699 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | hu | 1422819830508615430 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | nl | 5610655855358487221 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | pl | 8163761313345392776 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | pt | 5253884715906393116 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | vi | 1740877429814102450 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | tr | 2760962895634785428 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | ru | 7045343433771927648 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | uk | 5229751861519354976 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | ar | 8600626646399125374 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | ko | 8353987132172753017 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | zh | 7558912456429140642 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/akuma | ja | 5330127039501257395 |  |  | blocked | blocked_antibot_pow | src/all/akuma/src/eu/kanade/tachiyomi/extension/all/akuma/Akuma.kt:83 |
| src/all/allporncomicsco | all | 6353068724409812158 | madara |  | manual | custom_kotlin_override | src/all/allporncomicsco/src/eu/kanade/tachiyomi/extension/all/allporncomicsco/AllPornComicsCo.kt:21 |
| src/all/asmhentai | en | 6135783261825346877 | galleryadults | multisrc | passed |  | src/all/asmhentai |
| src/all/asmhentai | ja | 7717437664180966273 | galleryadults | multisrc | passed |  | src/all/asmhentai |
| src/all/asmhentai | zh | 2819783147032745073 | galleryadults | multisrc | passed |  | src/all/asmhentai |
| src/all/asmhentai | all | 7786528235956058474 | galleryadults | multisrc | passed |  | src/all/asmhentai |
| src/all/baobua | all | 514187608699312366 |  |  | manual | unresolved_selectors | src/all/baobua/src/eu/kanade/tachiyomi/extension/all/baobua/BaoBua.kt:8 |
| src/all/baramangaonline | all | 4820009787408102796 |  |  | manual | unresolved_search_request | src/all/baramangaonline/src/eu/kanade/tachiyomi/extension/all/baramangaonline/BaraMangaOnline.kt:7 |
| src/all/bookorbit | all | 8828143345277934555 |  |  | manual | custom_interceptor_or_protocol | src/all/bookorbit/src/eu/kanade/tachiyomi/extension/all/bookorbit/BookOrbit.kt:12 |
| src/all/buondua | all | 1435103006121310663 |  |  | manual | unresolved_selectors | src/all/buondua/src/eu/kanade/tachiyomi/extension/all/buondua/BuonDua.kt:13 |
| src/all/capibaratraductor | es | 3335229490349802396 |  |  | blocked | blocked_webview | src/all/capibaratraductor/src/eu/kanade/tachiyomi/extension/all/capibaratraductor/CapibaraTraductor.kt:200 |
| src/all/capibaratraductor | en | 8394685727969585479 |  |  | blocked | blocked_webview | src/all/capibaratraductor/src/eu/kanade/tachiyomi/extension/all/capibaratraductor/CapibaraTraductor.kt:200 |
| src/all/capibaratraductor | pt-BR | 5272454823212216907 |  |  | blocked | blocked_webview | src/all/capibaratraductor/src/eu/kanade/tachiyomi/extension/all/capibaratraductor/CapibaraTraductor.kt:200 |
| src/all/cinblue | all | 5232709760718559121 |  |  | manual | unresolved_search_request | src/all/cinblue/src/eu/kanade/tachiyomi/extension/all/cinblue/CinBlue.kt:8 |
| src/all/cinblue | en | 6252997692648633798 |  |  | manual | unresolved_search_request | src/all/cinblue/src/eu/kanade/tachiyomi/extension/all/cinblue/CinBlue.kt:8 |
| src/all/cinblue | ja | 282017109666936520 |  |  | manual | unresolved_search_request | src/all/cinblue/src/eu/kanade/tachiyomi/extension/all/cinblue/CinBlue.kt:8 |
| src/all/cinblue | zh | 7995694354716275847 |  |  | manual | unresolved_search_request | src/all/cinblue/src/eu/kanade/tachiyomi/extension/all/cinblue/CinBlue.kt:8 |
| src/all/cloudinsect | en | 2636590127264722226 |  |  | blocked | native_bitmap_descramble | src/all/cloudinsect/src/eu/kanade/tachiyomi/extension/all/cloudinsect/CloudInsect.kt:3 |
| src/all/cloudinsect | fr | 4865216530221384166 |  |  | blocked | native_bitmap_descramble | src/all/cloudinsect/src/eu/kanade/tachiyomi/extension/all/cloudinsect/CloudInsect.kt:3 |
| src/all/cloudinsect | zh | 2427108159055219287 |  |  | blocked | native_bitmap_descramble | src/all/cloudinsect/src/eu/kanade/tachiyomi/extension/all/cloudinsect/CloudInsect.kt:3 |
| src/all/cloudinsect | zh-Hant | 7128684306696478048 |  |  | blocked | native_bitmap_descramble | src/all/cloudinsect/src/eu/kanade/tachiyomi/extension/all/cloudinsect/CloudInsect.kt:3 |
| src/all/cloudinsect | ja | 301672750970058616 |  |  | blocked | native_bitmap_descramble | src/all/cloudinsect/src/eu/kanade/tachiyomi/extension/all/cloudinsect/CloudInsect.kt:3 |
| src/all/cloudinsect | ko | 2593529211897561998 |  |  | blocked | native_bitmap_descramble | src/all/cloudinsect/src/eu/kanade/tachiyomi/extension/all/cloudinsect/CloudInsect.kt:3 |
| src/all/cloudinsect | pt-BR | 9082824202638278554 |  |  | blocked | native_bitmap_descramble | src/all/cloudinsect/src/eu/kanade/tachiyomi/extension/all/cloudinsect/CloudInsect.kt:3 |
| src/all/cloudinsect | ru | 2298694533211369251 |  |  | blocked | native_bitmap_descramble | src/all/cloudinsect/src/eu/kanade/tachiyomi/extension/all/cloudinsect/CloudInsect.kt:3 |
| src/all/cloudinsect | es | 5505799999599764017 |  |  | blocked | native_bitmap_descramble | src/all/cloudinsect/src/eu/kanade/tachiyomi/extension/all/cloudinsect/CloudInsect.kt:3 |
| src/all/cloudinsect | ar | 6134198763572776095 |  |  | blocked | native_bitmap_descramble | src/all/cloudinsect/src/eu/kanade/tachiyomi/extension/all/cloudinsect/CloudInsect.kt:3 |
| src/all/comicfury | all | 5182817189941556265 |  |  | manual | custom_interceptor_or_protocol | src/all/comicfury/src/eu/kanade/tachiyomi/extension/all/comicfury/ComicFury.kt:14 |
| src/all/comicfury | en | 6251704791239468278 |  |  | manual | custom_interceptor_or_protocol | src/all/comicfury/src/eu/kanade/tachiyomi/extension/all/comicfury/ComicFury.kt:14 |
| src/all/comicfury | es | 4984634867953711392 |  |  | manual | custom_interceptor_or_protocol | src/all/comicfury/src/eu/kanade/tachiyomi/extension/all/comicfury/ComicFury.kt:14 |
| src/all/comicfury | pt-BR | 8655141799625656041 |  |  | manual | custom_interceptor_or_protocol | src/all/comicfury/src/eu/kanade/tachiyomi/extension/all/comicfury/ComicFury.kt:14 |
| src/all/comicfury | de | 7464199493988606175 |  |  | manual | custom_interceptor_or_protocol | src/all/comicfury/src/eu/kanade/tachiyomi/extension/all/comicfury/ComicFury.kt:14 |
| src/all/comicfury | fr | 2880365189708146138 |  |  | manual | custom_interceptor_or_protocol | src/all/comicfury/src/eu/kanade/tachiyomi/extension/all/comicfury/ComicFury.kt:14 |
| src/all/comicfury | it | 4412608991854703246 |  |  | manual | custom_interceptor_or_protocol | src/all/comicfury/src/eu/kanade/tachiyomi/extension/all/comicfury/ComicFury.kt:14 |
| src/all/comicfury | pl | 7974978914502436971 |  |  | manual | custom_interceptor_or_protocol | src/all/comicfury/src/eu/kanade/tachiyomi/extension/all/comicfury/ComicFury.kt:14 |
| src/all/comicfury | ja | 8819952928004218630 |  |  | manual | custom_interceptor_or_protocol | src/all/comicfury/src/eu/kanade/tachiyomi/extension/all/comicfury/ComicFury.kt:14 |
| src/all/comicfury | zh | 6187036261988654925 |  |  | manual | custom_interceptor_or_protocol | src/all/comicfury/src/eu/kanade/tachiyomi/extension/all/comicfury/ComicFury.kt:14 |
| src/all/comicfury | ru | 2995199135797572970 |  |  | manual | custom_interceptor_or_protocol | src/all/comicfury/src/eu/kanade/tachiyomi/extension/all/comicfury/ComicFury.kt:14 |
| src/all/comicfury | fi | 6411256237640188165 |  |  | manual | custom_interceptor_or_protocol | src/all/comicfury/src/eu/kanade/tachiyomi/extension/all/comicfury/ComicFury.kt:14 |
| src/all/comicfury | other | 501810935334397655 |  |  | manual | custom_interceptor_or_protocol | src/all/comicfury/src/eu/kanade/tachiyomi/extension/all/comicfury/ComicFury.kt:14 |
| src/all/comicfury | other | 2537678488019181229 |  |  | manual | custom_interceptor_or_protocol | src/all/comicfury/src/eu/kanade/tachiyomi/extension/all/comicfury/ComicFury.kt:14 |
| src/all/comicgrowl | all | 299423548273637501 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/all/comicklive | all | 4972933717624256217 |  |  | manual | unresolved_search_request | src/all/comicklive/src/eu/kanade/tachiyomi/extension/all/comicklive/Comick.kt:12 |
| src/all/comicomoe | ar | 5086884720719915296 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | bg | 4867333330493886170 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | bn | 5771818070748986010 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | ca | 3095020905698703818 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | cs | 1171010610016753962 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | da | 2369664645191754649 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | de | 3396241375451841274 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | el | 5511065944956127583 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | en | 3559700891137241617 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | es | 421001713198839926 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | es-419 | 5793495785431743938 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | fa | 8197032226162363938 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | fi | 6822549393919955296 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | fil | 107972799376904944 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | fr | 2624924122741823168 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | he | 1874051649296932808 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | hi | 3888160485731979410 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | hu | 1386468833470974396 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | id | 5891861694225720576 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | it | 2053987919540385824 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | ja | 1749672723477262856 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | ko | 2318801549902736506 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | lt | 6616993019820292612 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | ms | 8725213074702758357 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | my | 5878366857829717854 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | nl | 8806584878017283070 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | no | 658094791818840145 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | pl | 3424129970076446950 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | pt | 1175733226931421436 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | pt-BR | 1801818749249438203 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | ro | 3521781910117236684 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | ru | 4523578822361273107 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | sr | 7943943413330038950 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | sv | 177006754367946630 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | th | 4874858885982729257 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | tr | 587389454352776298 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | uk | 5142620970762265125 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | vi | 5943829719597742970 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | zh-Hans | 3362126562887981589 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicomoe | zh-Hant | 4802499564814580209 |  |  | blocked | native_bitmap_descramble | src/all/comicomoe/src/eu/kanade/tachiyomi/extension/all/comicomoe/Comicomoe.kt:3 |
| src/all/comicskingdom | en | 3350274514125477391 |  |  | manual | unresolved_search_request | src/all/comicskingdom/src/eu/kanade/tachiyomi/extension/all/comicskingdom/ComicsKingdom.kt:11 |
| src/all/comicskingdom | es | 6467305425630534148 |  |  | manual | unresolved_search_request | src/all/comicskingdom/src/eu/kanade/tachiyomi/extension/all/comicskingdom/ComicsKingdom.kt:11 |
| src/all/comikey | en | 2769857481066602061 |  |  | blocked | blocked_webview | src/all/comikey/src/eu/kanade/tachiyomi/extension/all/comikey/Comikey.kt:249 |
| src/all/comikey | es | 374080003312345029 |  |  | blocked | blocked_webview | src/all/comikey/src/eu/kanade/tachiyomi/extension/all/comikey/Comikey.kt:249 |
| src/all/comikey | id | 1684620622390751911 |  |  | blocked | blocked_webview | src/all/comikey/src/eu/kanade/tachiyomi/extension/all/comikey/Comikey.kt:249 |
| src/all/comikey | pt-BR | 4174862482785095737 |  |  | blocked | blocked_webview | src/all/comikey/src/eu/kanade/tachiyomi/extension/all/comikey/Comikey.kt:249 |
| src/all/comikey | pt-BR | 4923846262931005728 |  |  | blocked | blocked_webview | src/all/comikey/src/eu/kanade/tachiyomi/extension/all/comikey/Comikey.kt:249 |
| src/all/commitstrip | en | 5328240584854276436 |  |  | manual | unresolved_search_request | src/all/commitstrip/src/eu/kanade/tachiyomi/extension/all/commitstrip/CommitStrip.kt:7 |
| src/all/commitstrip | fr | 4187575309418573632 |  |  | manual | unresolved_search_request | src/all/commitstrip/src/eu/kanade/tachiyomi/extension/all/commitstrip/CommitStrip.kt:7 |
| src/all/coomer | all | 8715899195746116471 | kemono |  | manual | unsupported_theme | src/all/coomer/build.gradle.kts:11 |
| src/all/cosplayrule34 | all | 8633420017329212941 |  |  | manual | unresolved_search_request | src/all/cosplayrule34/src/eu/kanade/tachiyomi/extension/all/cosplayrule34/CosplayRule34.kt:9 |
| src/all/cosplaytele | all | 7395748658970167454 |  |  | manual | unresolved_search_request | src/all/cosplaytele/src/eu/kanade/tachiyomi/extension/all/cosplaytele/CosplayTele.kt:8 |
| src/all/cubari | en | 6338219619148105941 |  |  | blocked | blocked_webview | src/all/cubari/src/eu/kanade/tachiyomi/extension/all/cubari/Cubari.kt:37 |
| src/all/cubari | all | 1470847599087460255 |  |  | blocked | blocked_webview | src/all/cubari/src/eu/kanade/tachiyomi/extension/all/cubari/Cubari.kt:37 |
| src/all/cubari | other | 2013845246758512290 |  |  | blocked | blocked_webview | src/all/cubari/src/eu/kanade/tachiyomi/extension/all/cubari/Cubari.kt:37 |
| src/all/d9comics | es | 4322773046399946259 |  |  | manual | unresolved_search_request | src/all/d9comics/src/eu/kanade/tachiyomi/extension/all/d9comics/D9Comics.kt:7 |
| src/all/d9comics | en | 8402307151004919938 |  |  | manual | unresolved_search_request | src/all/d9comics/src/eu/kanade/tachiyomi/extension/all/d9comics/D9Comics.kt:7 |
| src/all/d9comics | pt-BR | 4395279892960513096 |  |  | manual | unresolved_search_request | src/all/d9comics/src/eu/kanade/tachiyomi/extension/all/d9comics/D9Comics.kt:7 |
| src/all/danbooru | all | 7602260701584916302 |  |  | manual | unresolved_search_request | src/all/danbooru/src/eu/kanade/tachiyomi/extension/all/danbooru/Danbooru.kt:13 |
| src/all/dbnewhope | all | 909008906078523978 |  |  | manual | unresolved_search_request | src/all/dbnewhope/src/eu/kanade/tachiyomi/extension/all/dbnewhope/DBNewHope.kt:7 |
| src/all/deviantart | all | 5211324870873630158 |  |  | manual | custom_interceptor_or_protocol | src/all/deviantart/src/eu/kanade/tachiyomi/extension/all/deviantart/DeviantArt.kt:16 |
| src/all/digimonweb | ja | 8660471815685206424 |  |  | manual | unresolved_search_request | src/all/digimonweb/src/eu/kanade/tachiyomi/extension/all/digimonweb/DigimonWeb.kt:7 |
| src/all/digimonweb | en | 8468605053315567898 |  |  | manual | unresolved_search_request | src/all/digimonweb/src/eu/kanade/tachiyomi/extension/all/digimonweb/DigimonWeb.kt:7 |
| src/all/digimonweb | zh | 3133590428988410706 |  |  | manual | unresolved_search_request | src/all/digimonweb/src/eu/kanade/tachiyomi/extension/all/digimonweb/DigimonWeb.kt:7 |
| src/all/dlsite | ja | 6040331647076858586 |  |  | blocked | native_bitmap_descramble | src/all/dlsite/src/eu/kanade/tachiyomi/extension/all/dlsite/PlayInterceptor.kt:3 |
| src/all/dlsite | en | 4210329134305024062 |  |  | blocked | native_bitmap_descramble | src/all/dlsite/src/eu/kanade/tachiyomi/extension/all/dlsite/PlayInterceptor.kt:3 |
| src/all/dlsite | zh-Hans | 4143192473289983105 |  |  | blocked | native_bitmap_descramble | src/all/dlsite/src/eu/kanade/tachiyomi/extension/all/dlsite/PlayInterceptor.kt:3 |
| src/all/dlsite | zh-Hant | 5622609959542190251 |  |  | blocked | native_bitmap_descramble | src/all/dlsite/src/eu/kanade/tachiyomi/extension/all/dlsite/PlayInterceptor.kt:3 |
| src/all/dlsite | ko | 1833705546601783759 |  |  | blocked | native_bitmap_descramble | src/all/dlsite/src/eu/kanade/tachiyomi/extension/all/dlsite/PlayInterceptor.kt:3 |
| src/all/dlsite | es | 3424571751101426986 |  |  | blocked | native_bitmap_descramble | src/all/dlsite/src/eu/kanade/tachiyomi/extension/all/dlsite/PlayInterceptor.kt:3 |
| src/all/dlsite | fr | 2400301331250345449 |  |  | blocked | native_bitmap_descramble | src/all/dlsite/src/eu/kanade/tachiyomi/extension/all/dlsite/PlayInterceptor.kt:3 |
| src/all/dlsite | id | 1152850440228902839 |  |  | blocked | native_bitmap_descramble | src/all/dlsite/src/eu/kanade/tachiyomi/extension/all/dlsite/PlayInterceptor.kt:3 |
| src/all/dlsite | th | 1421912116059473691 |  |  | blocked | native_bitmap_descramble | src/all/dlsite/src/eu/kanade/tachiyomi/extension/all/dlsite/PlayInterceptor.kt:3 |
| src/all/dlsite | vi | 8720823020064609415 |  |  | blocked | native_bitmap_descramble | src/all/dlsite/src/eu/kanade/tachiyomi/extension/all/dlsite/PlayInterceptor.kt:3 |
| src/all/dlsite | pt-BR | 5074778917405295493 |  |  | blocked | native_bitmap_descramble | src/all/dlsite/src/eu/kanade/tachiyomi/extension/all/dlsite/PlayInterceptor.kt:3 |
| src/all/dokibl | en | 869193781317771291 |  |  | manual | unresolved_search_request | src/all/dokibl/src/eu/kanade/tachiyomi/extension/all/dokibl/DokiBL.kt:7 |
| src/all/dokibl | id | 6821940844924519060 |  |  | manual | unresolved_search_request | src/all/dokibl/src/eu/kanade/tachiyomi/extension/all/dokibl/DokiBL.kt:7 |
| src/all/doudoudoujin | all | 4031568581018999460 |  |  | manual | unresolved_search_request | src/all/doudoudoujin/src/eu/kanade/tachiyomi/extension/all/doudoudoujin/DouDouDoujin.kt:7 |
| src/all/doujiva | all | 1868981745168096185 |  |  | manual | unresolved_json_mapping | src/all/doujiva/src/eu/kanade/tachiyomi/extension/all/doujiva/Doujiva.kt:8 |
| src/all/dragonballmultiverse | en | 5855032551259176250 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | fr | 7989144075938821809 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | ja | 2033023429560344772 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | zh | 4903395296014438593 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | es | 2743233241005498558 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | it | 8107468051584194246 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | pt | 5511951724437637256 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | de | 7576053878109850761 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | pl | 8371548443782837856 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | nl | 5007169057258882420 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | tr | 7492246554765916610 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | pt-BR | 1618337326936347760 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | hu | 525585394857906081 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | ga | 4704003050199034697 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | ca | 8851885792094862644 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | no | 6890714885948456521 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | ru | 7944056408443917590 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | ro | 2620385605605077513 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | eu | 5961569572141989337 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | lt | 5710504167796125606 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | hr | 8978307150219982189 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | ko | 2035574753584485369 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | fi | 3125099729987730580 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | he | 5131201512681860705 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | bg | 4845919081798207608 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | sv | 1446884092638094471 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | el | 9218696211252404910 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | es-419 | 4156406679136971778 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | ar | 3744905183009204736 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | fil | 3217346477673086342 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | la | 4102859909531263289 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | da | 3145772760974227844 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | co | 8542101819541236153 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | br | 1106049048608045535 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | vec | 6824599919928625662 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | lmo | 8795012289956874023 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/dragonballmultiverse | fr | 5582703984897222132 |  |  | blocked | native_bitmap_descramble | src/all/dragonballmultiverse/src/eu/kanade/tachiyomi/extension/all/dragonballmultiverse/DbMultiverse.kt:3 |
| src/all/e621 | all | 3580576879040377475 |  |  | manual | custom_interceptor_or_protocol | src/all/e621/src/eu/kanade/tachiyomi/extension/all/e621/E621.kt:11 |
| src/all/elitebabes | all | 6842598531101194683 | masonry | multisrc | passed |  | src/all/elitebabes |
| src/all/everiaclub | all | 7698513740234984368 |  |  | manual | unresolved_search_request | src/all/everiaclub/src/eu/kanade/tachiyomi/extension/all/everiaclub/EveriaClub.kt:8 |
| src/all/everiaclubcom | all | 8698756602692547891 |  |  | manual | unresolved_search_request | src/all/everiaclubcom/src/eu/kanade/tachiyomi/extension/all/everiaclubcom/EveriaClubCom.kt:8 |
| src/all/fastestmanga | en | 2159341238645919191 | madara | multisrc | passed |  | src/all/fastestmanga |
| src/all/fastestmanga | tr | 4917589149624400178 | madara | multisrc | passed |  | src/all/fastestmanga |
| src/all/fastestmanga | ar | 8174656475860495815 | madara | multisrc | passed |  | src/all/fastestmanga |
| src/all/femjoyhunter | all | 9185590742756804817 | masonry | multisrc | passed |  | src/all/femjoyhunter |
| src/all/foamgirl | all | 5874068195320206396 |  |  | manual | unresolved_selectors | src/all/foamgirl/src/eu/kanade/tachiyomi/extension/all/foamgirl/FoamGirl.kt:8 |
| src/all/foolslidecustomizable | other | 6351052922295965587 | foolslide | multisrc | passed |  | src/all/foolslidecustomizable |
| src/all/fourkhd | all | 6501663152246384585 |  |  | manual | unresolved_search_request | src/all/fourkhd/src/eu/kanade/tachiyomi/extension/all/fourkhd/FourKHD.kt:7 |
| src/all/freeadultcomix | en | 5586982087438112012 |  |  | manual | unresolved_search_request | src/all/freeadultcomix/src/eu/kanade/tachiyomi/extension/all/freeadultcomix/FreeAdultComix.kt:7 |
| src/all/freeadultcomix | es | 128035811126704594 |  |  | manual | unresolved_search_request | src/all/freeadultcomix/src/eu/kanade/tachiyomi/extension/all/freeadultcomix/FreeAdultComix.kt:7 |
| src/all/fsicomics | en | 6559215119939537337 |  |  | manual | unresolved_search_request | src/all/fsicomics/src/eu/kanade/tachiyomi/extension/all/fsicomics/FsiComics.kt:9 |
| src/all/fsicomics | es | 602403175358649566 |  |  | manual | unresolved_search_request | src/all/fsicomics/src/eu/kanade/tachiyomi/extension/all/fsicomics/FsiComics.kt:9 |
| src/all/fsicomics | de | 8864443696116780443 |  |  | manual | unresolved_search_request | src/all/fsicomics/src/eu/kanade/tachiyomi/extension/all/fsicomics/FsiComics.kt:9 |
| src/all/fsicomics | fr | 3957062723829771136 |  |  | manual | unresolved_search_request | src/all/fsicomics/src/eu/kanade/tachiyomi/extension/all/fsicomics/FsiComics.kt:9 |
| src/all/fsicomics | it | 439087378480236546 |  |  | manual | unresolved_search_request | src/all/fsicomics/src/eu/kanade/tachiyomi/extension/all/fsicomics/FsiComics.kt:9 |
| src/all/fsicomics | pt-BR | 6798983185357404798 |  |  | manual | unresolved_search_request | src/all/fsicomics/src/eu/kanade/tachiyomi/extension/all/fsicomics/FsiComics.kt:9 |
| src/all/ftvhunter | all | 2424130356866336342 | masonry | multisrc | passed |  | src/all/ftvhunter |
| src/all/galleryepic | en | 5621791889139364299 |  |  | blocked | blocked_bitmap_drm | src/all/galleryepic/src/eu/kanade/tachiyomi/extension/all/galleryepic/GalleryEpic.kt:6 |
| src/all/galleryepic | zh | 4370512651306488776 |  |  | blocked | blocked_bitmap_drm | src/all/galleryepic/src/eu/kanade/tachiyomi/extension/all/galleryepic/GalleryEpic.kt:6 |
| src/all/gaoqingpao | all | 236739059178218146 |  |  | manual | unresolved_search_request | src/all/gaoqingpao/src/eu/kanade/tachiyomi/extension/all/gaoqingpao/Gaoqingpao.kt:8 |
| src/all/gelbooru | all | 3572557892655030431 |  |  | manual | unresolved_search_request | src/all/gelbooru/src/eu/kanade/tachiyomi/extension/all/gelbooru/Gelbooru.kt:9 |
| src/all/globalcomix | sq | 3356591153022230079 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | ar | 1187989220698209376 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | bg | 6787452093863347937 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | bn | 1751301957307147711 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | pt-BR | 6857041228017945908 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | zh-Hans | 7151191693036508367 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | cs | 4590681486679254754 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | de | 8246492784517686839 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | da | 5048347663546425663 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | el | 5023036788669530148 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | en | 1702911211040495914 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | es | 4898409906840499301 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | fa | 3091586499988578585 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | fi | 8293773554510083311 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | fil | 7193534094270200605 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | fr | 1331353277450289630 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | hi | 7833228326192857667 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | hu | 1139058264127464070 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | id | 5793414625714246782 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | it | 680772027911898954 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | he | 4966216283610323571 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | ja | 5239712539549115551 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | ko | 7082086175158655309 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | ms | 4045163592638299384 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | nl | 8660336682320212854 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | pl | 9036722702118837888 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | pt | 1914303745574265340 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | ro | 868801900692890109 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | ru | 8611257855285214680 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | sv | 3631246013481179045 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | sl | 1644770244825001357 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | ta | 5543642209942020458 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | th | 7868281684851943971 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | tr | 2641311214423625823 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | uk | 1335726222164693622 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | ur | 2272106648760140404 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/globalcomix | vi | 6987743887369255757 |  | transpiled | passed |  | src/all/globalcomix |
| src/all/gocomics | en | 5960491017424675036 |  |  | manual | unresolved_search_request | src/all/gocomics/src/eu/kanade/tachiyomi/extension/all/gocomics/GoComics.kt:8 |
| src/all/gocomics | es | 343600051336441579 |  |  | manual | unresolved_search_request | src/all/gocomics/src/eu/kanade/tachiyomi/extension/all/gocomics/GoComics.kt:8 |
| src/all/googledrive | all | 1634509943585349172 |  |  | manual | custom_interceptor_or_protocol | src/all/googledrive/src/eu/kanade/tachiyomi/extension/all/googledrive/GoogleDrive.kt:10 |
| src/all/grabberzone | all | 7008887237419113673 | madara | multisrc | passed |  | src/all/grabberzone |
| src/all/hentai20ink | all | 2602706581383358969 | madara | multisrc | passed |  | src/all/hentai20ink |
| src/all/hentai20ink | en | 2040440472226999633 | madara | multisrc | passed |  | src/all/hentai20ink |
| src/all/hentai20ink | ko | 7010405604412975120 | madara | multisrc | passed |  | src/all/hentai20ink |
| src/all/hentai3 | all | 6915411826598362561 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | en | 7819216870104067677 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | ja | 2859097949969075077 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | ko | 1633661983859923604 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | zh | 6260479722543828095 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | es | 373755159908438683 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | pt | 1132983959765816866 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | id | 49558592523574241 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | jv | 7615826761003926053 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | tl | 3940534831604021485 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | vi | 6096870058125388335 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | th | 3039466073711396152 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | my | 3523364768003208635 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | tr | 359674482170560410 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | ru | 4917651850397277037 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | uk | 3501213105339612791 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | pl | 7940950215101782907 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | de | 7057309244033446342 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | it | 419728421305339582 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | fr | 4290439286788644779 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | nl | 7640863230103182507 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | cs | 3862668659803323645 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | hu | 8643172240389130297 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | bg | 2158865776377405902 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | is | 8884989104958593922 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | la | 5003216810967182175 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | ar | 1533969146563051444 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentai3 | ceb | 8630005846383434774 |  | transpiled | passed |  | src/all/hentai3 |
| src/all/hentaiclap | en | 4669720973606832131 | galleryadults |  | manual | custom_kotlin_override | src/all/hentaiclap/src/eu/kanade/tachiyomi/extension/all/hentaiclap/HentaiClap.kt:53 |
| src/all/hentaiclap | ja | 6555001014787781415 | galleryadults |  | manual | custom_kotlin_override | src/all/hentaiclap/src/eu/kanade/tachiyomi/extension/all/hentaiclap/HentaiClap.kt:53 |
| src/all/hentaiclap | es | 3850919359635656867 | galleryadults |  | manual | custom_kotlin_override | src/all/hentaiclap/src/eu/kanade/tachiyomi/extension/all/hentaiclap/HentaiClap.kt:53 |
| src/all/hentaiclap | fr | 5921280667124291925 | galleryadults |  | manual | custom_kotlin_override | src/all/hentaiclap/src/eu/kanade/tachiyomi/extension/all/hentaiclap/HentaiClap.kt:53 |
| src/all/hentaiclap | ko | 5767526394760422752 | galleryadults |  | manual | custom_kotlin_override | src/all/hentaiclap/src/eu/kanade/tachiyomi/extension/all/hentaiclap/HentaiClap.kt:53 |
| src/all/hentaiclap | de | 8967782116586417155 | galleryadults |  | manual | custom_kotlin_override | src/all/hentaiclap/src/eu/kanade/tachiyomi/extension/all/hentaiclap/HentaiClap.kt:53 |
| src/all/hentaiclap | ru | 6094288720581360350 | galleryadults |  | manual | custom_kotlin_override | src/all/hentaiclap/src/eu/kanade/tachiyomi/extension/all/hentaiclap/HentaiClap.kt:53 |
| src/all/hentaiclap | all | 8530157161768970028 | galleryadults |  | manual | custom_kotlin_override | src/all/hentaiclap/src/eu/kanade/tachiyomi/extension/all/hentaiclap/HentaiClap.kt:53 |
| src/all/hentaicosplay | all | 3422463439145930309 | hentaicosplayxxx |  | manual | unsupported_theme | src/all/hentaicosplay/build.gradle.kts:11 |
| src/all/hentaienvy | en | 8073115021554725655 | galleryadults | multisrc | passed |  | src/all/hentaienvy |
| src/all/hentaienvy | ja | 7983253093172640758 | galleryadults | multisrc | passed |  | src/all/hentaienvy |
| src/all/hentaienvy | es | 351350516671223209 | galleryadults | multisrc | passed |  | src/all/hentaienvy |
| src/all/hentaienvy | fr | 1191404418837235865 | galleryadults | multisrc | passed |  | src/all/hentaienvy |
| src/all/hentaienvy | ko | 2611030308394588473 | galleryadults | multisrc | passed |  | src/all/hentaienvy |
| src/all/hentaienvy | de | 2455783957781415791 | galleryadults | multisrc | passed |  | src/all/hentaienvy |
| src/all/hentaienvy | ru | 6651113074608915226 | galleryadults | multisrc | passed |  | src/all/hentaienvy |
| src/all/hentaienvy | all | 918989295758523524 | galleryadults | multisrc | passed |  | src/all/hentaienvy |
| src/all/hentaiera | en | 647637185891033517 | galleryadults | multisrc | passed |  | src/all/hentaiera |
| src/all/hentaiera | ja | 2492666945996599997 | galleryadults | multisrc | passed |  | src/all/hentaiera |
| src/all/hentaiera | es | 1720815810677381837 | galleryadults | multisrc | passed |  | src/all/hentaiera |
| src/all/hentaiera | fr | 6887659515539839354 | galleryadults | multisrc | passed |  | src/all/hentaiera |
| src/all/hentaiera | ko | 5930644847758440964 | galleryadults | multisrc | passed |  | src/all/hentaiera |
| src/all/hentaiera | de | 1901100795183424105 | galleryadults | multisrc | passed |  | src/all/hentaiera |
| src/all/hentaiera | ru | 4966955732363898584 | galleryadults | multisrc | passed |  | src/all/hentaiera |
| src/all/hentaiera | all | 5238899243957092391 | galleryadults | multisrc | passed |  | src/all/hentaiera |
| src/all/hentaifox | en | 7945033982379409892 | galleryadults | multisrc | passed |  | src/all/hentaifox |
| src/all/hentaifox | ja | 8640201438684762638 | galleryadults | multisrc | passed |  | src/all/hentaifox |
| src/all/hentaifox | zh | 3252050349835097844 | galleryadults | multisrc | passed |  | src/all/hentaifox |
| src/all/hentaifox | ko | 2146024794445748144 | galleryadults | multisrc | passed |  | src/all/hentaifox |
| src/all/hentaifox | all | 2697587119837846427 | galleryadults | multisrc | passed |  | src/all/hentaifox |
| src/all/hentaihand | all | 1235047015955289468 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | ja | 4992571563369273240 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | en | 1438773694780928937 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | zh | 866133291730804205 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | bg | 7561346598466986562 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | ceb | 2136686110556284465 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | other | 7302549142935671434 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | tl | 8205998909543626240 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | ar | 5494684486943087247 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | el | 9098484674492839156 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | sr | 259350817779848434 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | jv | 8174384290387590645 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | uk | 299569391162966579 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | tr | 6304497572870246566 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | fi | 4855613465785451164 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | la | 3078530910469685147 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | mn | 4197081087116305652 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | eo | 6189674531673390664 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | sk | 3548394435548008920 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | cs | 6818645358118704394 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | ko | 2772498967425526818 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | ru | 5788099943016900736 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | it | 8272502917504358946 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | es | 1049245690865797006 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | pt-BR | 2516244587139644000 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | th | 392245224742696225 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | fr | 2304134427430911086 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | id | 202981519301875762 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | vi | 474754362133655719 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | de | 8300414741852788090 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | pl | 6173663752022195918 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | hu | 6490746811386262494 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | nl | 7899387259192038112 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaihand | hi | 1337874080374168573 | hentaihand | multisrc | passed |  | src/all/hentaihand |
| src/all/hentaiimage | all | 8365811741007899719 | hentaicosplayxxx |  | manual | unsupported_theme | src/all/hentaiimage/build.gradle.kts:11 |
| src/all/hentailoop | all | 3077154580363219152 |  |  | manual | unresolved_search_request | src/all/hentailoop/src/eu/kanade/tachiyomi/extension/all/hentailoop/HentaiLoop.kt:9 |
| src/all/hentainame | all | 5877161978238359494 | galleryadults |  | manual | custom_kotlin_override | src/all/hentainame/src/eu/kanade/tachiyomi/extension/all/hentainame/HentaiName.kt:1 |
| src/all/hentaipaw | all | 1884039837211773334 |  |  | manual | unresolved_search_request | src/all/hentaipaw/src/eu/kanade/tachiyomi/extension/all/hentaipaw/HentaiPaw.kt:7 |
| src/all/hentairox | en | 2799291971714927306 | galleryadults |  | manual | custom_kotlin_override | src/all/hentairox/src/eu/kanade/tachiyomi/extension/all/hentairox/HentaiRox.kt:89 |
| src/all/hentairox | ja | 2013504679812912827 | galleryadults |  | manual | custom_kotlin_override | src/all/hentairox/src/eu/kanade/tachiyomi/extension/all/hentairox/HentaiRox.kt:89 |
| src/all/hentairox | all | 3310562162433401964 | galleryadults |  | manual | custom_kotlin_override | src/all/hentairox/src/eu/kanade/tachiyomi/extension/all/hentairox/HentaiRox.kt:89 |
| src/all/hentairun | all | 259315509458611963 |  |  | manual | unresolved_search_request | src/all/hentairun/src/eu/kanade/tachiyomi/extension/all/hentairun/HentaiRun.kt:7 |
| src/all/hentairun | en | 5266493292534665911 |  |  | manual | unresolved_search_request | src/all/hentairun/src/eu/kanade/tachiyomi/extension/all/hentairun/HentaiRun.kt:7 |
| src/all/hentairun | ja | 6553195431457750531 |  |  | manual | unresolved_search_request | src/all/hentairun/src/eu/kanade/tachiyomi/extension/all/hentairun/HentaiRun.kt:7 |
| src/all/hentairun | es | 8517078676033618783 |  |  | manual | unresolved_search_request | src/all/hentairun/src/eu/kanade/tachiyomi/extension/all/hentairun/HentaiRun.kt:7 |
| src/all/hentairun | fr | 9149817790355195719 |  |  | manual | unresolved_search_request | src/all/hentairun/src/eu/kanade/tachiyomi/extension/all/hentairun/HentaiRun.kt:7 |
| src/all/hentairun | ko | 2919841486625717275 |  |  | manual | unresolved_search_request | src/all/hentairun/src/eu/kanade/tachiyomi/extension/all/hentairun/HentaiRun.kt:7 |
| src/all/hentairun | de | 7487426144577306142 |  |  | manual | unresolved_search_request | src/all/hentairun/src/eu/kanade/tachiyomi/extension/all/hentairun/HentaiRun.kt:7 |
| src/all/hentairun | ru | 1581884304186912792 |  |  | manual | unresolved_search_request | src/all/hentairun/src/eu/kanade/tachiyomi/extension/all/hentairun/HentaiRun.kt:7 |
| src/all/hentaizap | en | 3055889891446984546 | galleryadults | multisrc | passed |  | src/all/hentaizap |
| src/all/hentaizap | ja | 6555947477839387123 | galleryadults | multisrc | passed |  | src/all/hentaizap |
| src/all/hentaizap | es | 4825793506555725623 | galleryadults | multisrc | passed |  | src/all/hentaizap |
| src/all/hentaizap | fr | 7896453910191786163 | galleryadults | multisrc | passed |  | src/all/hentaizap |
| src/all/hentaizap | ko | 9190914504602528025 | galleryadults | multisrc | passed |  | src/all/hentaizap |
| src/all/hentaizap | de | 1397842818609440667 | galleryadults | multisrc | passed |  | src/all/hentaizap |
| src/all/hentaizap | ru | 6614026304171193007 | galleryadults | multisrc | passed |  | src/all/hentaizap |
| src/all/hentaizap | all | 279262715881564190 | galleryadults | multisrc | passed |  | src/all/hentaizap |
| src/all/historyofhyrule | all | 1995287596306677267 |  |  | manual | unresolved_search_request | src/all/historyofhyrule/src/eu/kanade/tachiyomi/extension/all/historyofhyrule/HistoryOfHyrule.kt:7 |
| src/all/hniscantrad | all | 4972198006998831006 | pizzareader | multisrc | passed |  | src/all/hniscantrad |
| src/all/holonometria | ja | 8779183423368672304 |  |  | manual | unresolved_search_request | src/all/holonometria/src/eu/kanade/tachiyomi/extension/all/holonometria/Holonometria.kt:7 |
| src/all/holonometria | en | 1334492919632049277 |  |  | manual | unresolved_search_request | src/all/holonometria/src/eu/kanade/tachiyomi/extension/all/holonometria/Holonometria.kt:7 |
| src/all/holonometria | id | 5054301488874110968 |  |  | manual | unresolved_search_request | src/all/holonometria/src/eu/kanade/tachiyomi/extension/all/holonometria/Holonometria.kt:7 |
| src/all/honeytoon | de | 8586216664933826829 |  |  | blocked | blocked_image_crypto | src/all/honeytoon/src/eu/kanade/tachiyomi/extension/all/honeytoon/Honeytoon.kt:62 |
| src/all/honeytoon | en | 1063521896373496908 |  |  | blocked | blocked_image_crypto | src/all/honeytoon/src/eu/kanade/tachiyomi/extension/all/honeytoon/Honeytoon.kt:62 |
| src/all/honeytoon | es | 5514199583083468982 |  |  | blocked | blocked_image_crypto | src/all/honeytoon/src/eu/kanade/tachiyomi/extension/all/honeytoon/Honeytoon.kt:62 |
| src/all/honeytoon | fr | 6559632390565356882 |  |  | blocked | blocked_image_crypto | src/all/honeytoon/src/eu/kanade/tachiyomi/extension/all/honeytoon/Honeytoon.kt:62 |
| src/all/honeytoon | it | 9071118557363497394 |  |  | blocked | blocked_image_crypto | src/all/honeytoon/src/eu/kanade/tachiyomi/extension/all/honeytoon/Honeytoon.kt:62 |
| src/all/honeytoon | pt-BR | 7482415595909557945 |  |  | blocked | blocked_image_crypto | src/all/honeytoon/src/eu/kanade/tachiyomi/extension/all/honeytoon/Honeytoon.kt:62 |
| src/all/hotcomics | en | 6335003343669033128 |  |  | manual | custom_interceptor_or_protocol | src/all/hotcomics/src/eu/kanade/tachiyomi/extension/all/hotcomics/HotComics.kt:12 |
| src/all/hotcomics | de | 3150636141091232483 |  |  | manual | custom_interceptor_or_protocol | src/all/hotcomics/src/eu/kanade/tachiyomi/extension/all/hotcomics/HotComics.kt:12 |
| src/all/imhentai | en | 1797754663718263026 | galleryadults |  | manual | custom_kotlin_override | src/all/imhentai/src/eu/kanade/tachiyomi/extension/all/imhentai/IMHentai.kt:35 |
| src/all/imhentai | ja | 2843704102372436364 | galleryadults |  | manual | custom_kotlin_override | src/all/imhentai/src/eu/kanade/tachiyomi/extension/all/imhentai/IMHentai.kt:35 |
| src/all/imhentai | es | 1600533831542201953 | galleryadults |  | manual | custom_kotlin_override | src/all/imhentai/src/eu/kanade/tachiyomi/extension/all/imhentai/IMHentai.kt:35 |
| src/all/imhentai | fr | 6518732459102419415 | galleryadults |  | manual | custom_kotlin_override | src/all/imhentai/src/eu/kanade/tachiyomi/extension/all/imhentai/IMHentai.kt:35 |
| src/all/imhentai | ko | 520535890722709208 | galleryadults |  | manual | custom_kotlin_override | src/all/imhentai/src/eu/kanade/tachiyomi/extension/all/imhentai/IMHentai.kt:35 |
| src/all/imhentai | de | 341676138799608238 | galleryadults |  | manual | custom_kotlin_override | src/all/imhentai/src/eu/kanade/tachiyomi/extension/all/imhentai/IMHentai.kt:35 |
| src/all/imhentai | ru | 7505608677115153818 | galleryadults |  | manual | custom_kotlin_override | src/all/imhentai/src/eu/kanade/tachiyomi/extension/all/imhentai/IMHentai.kt:35 |
| src/all/imhentai | all | 3395462671769287908 | galleryadults |  | manual | custom_kotlin_override | src/all/imhentai/src/eu/kanade/tachiyomi/extension/all/imhentai/IMHentai.kt:35 |
| src/all/inkrush | en | 5752324338174300074 |  |  | manual | unresolved_search_request | src/all/inkrush/src/eu/kanade/tachiyomi/extension/all/inkrush/Inkwell.kt:7 |
| src/all/inkrush | id | 8936175544393623128 |  |  | manual | unresolved_search_request | src/all/inkrush/src/eu/kanade/tachiyomi/extension/all/inkrush/Inkwell.kt:7 |
| src/all/internetarchive | all | 1829328537302010998 |  |  | manual | custom_interceptor_or_protocol | src/all/internetarchive/src/eu/kanade/tachiyomi/extension/all/internetarchive/InternetArchive.kt:9 |
| src/all/ithinkilikeyou | all | 8934072178713434939 |  |  | manual | unresolved_search_request | src/all/ithinkilikeyou/src/eu/kanade/tachiyomi/extension/all/ithinkilikeyou/IThinkILikeYou.kt:7 |
| src/all/jagodibuja | en | 5211085235074917460 |  |  | blocked | blocked_webview | src/all/jagodibuja/src/eu/kanade/tachiyomi/extension/all/jagodibuja/JagoDibuja.kt:106 |
| src/all/jagodibuja | es | 1054161232279721820 |  |  | blocked | blocked_webview | src/all/jagodibuja/src/eu/kanade/tachiyomi/extension/all/jagodibuja/JagoDibuja.kt:106 |
| src/all/jellyfin | all | 1100359934660540567 |  |  | blocked | native_bitmap_descramble | src/all/jellyfin/src/eu/kanade/tachiyomi/extension/all/jellyfin/PageReader.kt:3 |
| src/all/jjcos | all | 5763134940669279175 |  |  | manual | unresolved_search_request | src/all/jjcos/src/eu/kanade/tachiyomi/extension/all/jjcos/JJCOS.kt:7 |
| src/all/joymiihub | all | 8421979328901634475 | masonry | multisrc | passed |  | src/all/joymiihub |
| src/all/junmeitu | all | 4721197766605490540 |  |  | manual | unresolved_search_request | src/all/junmeitu/src/eu/kanade/tachiyomi/extension/all/junmeitu/Junmeitu.kt:8 |
| src/all/kaktustoon | es | 2539152202209658025 |  |  | manual | unresolved_search_request | src/all/kaktustoon/src/eu/kanade/tachiyomi/extension/all/kaktustoon/Kaktustoon.kt:7 |
| src/all/kaktustoon | pt-BR | 4174139618904192059 |  |  | manual | unresolved_search_request | src/all/kaktustoon/src/eu/kanade/tachiyomi/extension/all/kaktustoon/Kaktustoon.kt:7 |
| src/all/kaktustoon | tr | 418615417849592506 |  |  | manual | unresolved_search_request | src/all/kaktustoon/src/eu/kanade/tachiyomi/extension/all/kaktustoon/Kaktustoon.kt:7 |
| src/all/kemono | all | 2011050813940802605 | kemono |  | manual | unsupported_theme | src/all/kemono/build.gradle.kts:11 |
| src/all/kiutaku | all | 3040035304874076216 |  |  | manual | unresolved_search_request | src/all/kiutaku/src/eu/kanade/tachiyomi/extension/all/kiutaku/Kiutaku.kt:7 |
| src/all/koakuma | all | 3316011145205393483 |  |  | manual | custom_interceptor_or_protocol | src/all/koakuma/src/eu/kanade/tachiyomi/extension/all/koakuma/AnubisInterceptor.kt:7 |
| src/all/kodokustudio | all | 4730948540511990292 |  |  | manual | unresolved_search_request | src/all/kodokustudio/src/eu/kanade/tachiyomi/extension/all/kodokustudio/KodokuStudio.kt:10 |
| src/all/komga | all | 4508733312114627536 |  |  | manual | custom_interceptor_or_protocol | src/all/komga/src/eu/kanade/tachiyomi/extension/all/komga/Komga.kt:20 |
| src/all/komga | all | 8074481155021144106 |  |  | manual | custom_interceptor_or_protocol | src/all/komga/src/eu/kanade/tachiyomi/extension/all/komga/Komga.kt:20 |
| src/all/komga | all | 5132811728275817394 |  |  | manual | custom_interceptor_or_protocol | src/all/komga/src/eu/kanade/tachiyomi/extension/all/komga/Komga.kt:20 |
| src/all/kusowanka | all | 2174847726253593532 |  |  | manual | unresolved_search_request | src/all/kusowanka/src/eu/kanade/tachiyomi/extension/all/kusowanka/Kusowanka.kt:7 |
| src/all/lanraragi | all | 4482480338677079857 |  |  | manual | custom_interceptor_or_protocol | src/all/lanraragi/src/eu/kanade/tachiyomi/extension/all/lanraragi/LANraragi.kt:18 |
| src/all/lanraragi | all | 6188058704030343819 |  |  | manual | custom_interceptor_or_protocol | src/all/lanraragi/src/eu/kanade/tachiyomi/extension/all/lanraragi/LANraragi.kt:18 |
| src/all/leagueoflegends | en | 5421383187922044761 |  | transpiled | passed |  | src/all/leagueoflegends |
| src/all/leagueoflegends | de | 380479987909263478 |  | transpiled | passed |  | src/all/leagueoflegends |
| src/all/leagueoflegends | es | 2505034801993260082 |  | transpiled | passed |  | src/all/leagueoflegends |
| src/all/leagueoflegends | fr | 8921189687191630727 |  | transpiled | passed |  | src/all/leagueoflegends |
| src/all/leagueoflegends | it | 2993141237027207546 |  | transpiled | passed |  | src/all/leagueoflegends |
| src/all/leagueoflegends | pl | 4102855915741272173 |  | transpiled | passed |  | src/all/leagueoflegends |
| src/all/leagueoflegends | el | 3431750855616467337 |  | transpiled | passed |  | src/all/leagueoflegends |
| src/all/leagueoflegends | ro | 8175862906648984382 |  | transpiled | passed |  | src/all/leagueoflegends |
| src/all/leagueoflegends | hu | 8553752347472368081 |  | transpiled | passed |  | src/all/leagueoflegends |
| src/all/leagueoflegends | cs | 241129525014815798 |  | transpiled | passed |  | src/all/leagueoflegends |
| src/all/leagueoflegends | es-419 | 3236903197935016602 |  | transpiled | passed |  | src/all/leagueoflegends |
| src/all/leagueoflegends | pt-BR | 7646731134152168219 |  | transpiled | passed |  | src/all/leagueoflegends |
| src/all/leagueoflegends | ja | 1617144019668124895 |  | transpiled | passed |  | src/all/leagueoflegends |
| src/all/leagueoflegends | ru | 6359895141227528344 |  | transpiled | passed |  | src/all/leagueoflegends |
| src/all/leagueoflegends | tr | 4983763186502997670 |  | transpiled | passed |  | src/all/leagueoflegends |
| src/all/leagueoflegends | ko | 1822275077186160208 |  | transpiled | passed |  | src/all/leagueoflegends |
| src/all/lectorhentai | es | 8958717893181709494 | mangathemesia |  | manual | unsupported_crypto_flow | src/all/lectorhentai/src/eu/kanade/tachiyomi/extension/all/lectorhentai/Dto.kt:1 |
| src/all/lectorhentai | en | 8489181931479760463 | mangathemesia |  | manual | unsupported_crypto_flow | src/all/lectorhentai/src/eu/kanade/tachiyomi/extension/all/lectorhentai/Dto.kt:1 |
| src/all/lectorhentai | pt-BR | 5058580091709701948 | mangathemesia |  | manual | unsupported_crypto_flow | src/all/lectorhentai/src/eu/kanade/tachiyomi/extension/all/lectorhentai/Dto.kt:1 |
| src/all/lectorhentai | fr | 4914913366912503287 | mangathemesia |  | manual | unsupported_crypto_flow | src/all/lectorhentai/src/eu/kanade/tachiyomi/extension/all/lectorhentai/Dto.kt:1 |
| src/all/lectorhentai | ru | 8641401715047807893 | mangathemesia |  | manual | unsupported_crypto_flow | src/all/lectorhentai/src/eu/kanade/tachiyomi/extension/all/lectorhentai/Dto.kt:1 |
| src/all/lemoon | all | 2363849104410739815 |  |  | manual | custom_interceptor_or_protocol | src/all/lemoon/src/eu/kanade/tachiyomi/extension/all/lemoon/Lemoon.kt:7 |
| src/all/lezhin | es | 8262325273690516375 |  |  | manual | custom_interceptor_or_protocol | src/all/lezhin/src/eu/kanade/tachiyomi/extension/all/lezhin/Lezhin.kt:13 |
| src/all/lezhin | fr | 4022871548881758868 |  |  | manual | custom_interceptor_or_protocol | src/all/lezhin/src/eu/kanade/tachiyomi/extension/all/lezhin/Lezhin.kt:13 |
| src/all/lezhin | de | 2274594792484880609 |  |  | manual | custom_interceptor_or_protocol | src/all/lezhin/src/eu/kanade/tachiyomi/extension/all/lezhin/Lezhin.kt:13 |
| src/all/lezhin | th | 6959977568265193162 |  |  | manual | custom_interceptor_or_protocol | src/all/lezhin/src/eu/kanade/tachiyomi/extension/all/lezhin/Lezhin.kt:13 |
| src/all/lunaranime | all | 5813468393870703615 |  |  | blocked | blocked_dynamic_js | src/all/lunaranime/src/eu/kanade/tachiyomi/extension/all/lunaranime/ReaderCodec.kt:23 |
| src/all/lunaranime | en | 7328677245254276970 |  |  | blocked | blocked_dynamic_js | src/all/lunaranime/src/eu/kanade/tachiyomi/extension/all/lunaranime/ReaderCodec.kt:23 |
| src/all/lunaranime | id | 8130073422666383933 |  |  | blocked | blocked_dynamic_js | src/all/lunaranime/src/eu/kanade/tachiyomi/extension/all/lunaranime/ReaderCodec.kt:23 |
| src/all/lunaranime | ja | 2848743514286834588 |  |  | blocked | blocked_dynamic_js | src/all/lunaranime/src/eu/kanade/tachiyomi/extension/all/lunaranime/ReaderCodec.kt:23 |
| src/all/luscious | en | 2774395484485436593 |  |  | blocked | native_bitmap_descramble | src/all/luscious/src/eu/kanade/tachiyomi/extension/all/luscious/AnimatedWebp.kt:3 |
| src/all/luscious | ja | 356192691213044104 |  |  | blocked | native_bitmap_descramble | src/all/luscious/src/eu/kanade/tachiyomi/extension/all/luscious/AnimatedWebp.kt:3 |
| src/all/luscious | es | 4290611657061143259 |  |  | blocked | native_bitmap_descramble | src/all/luscious/src/eu/kanade/tachiyomi/extension/all/luscious/AnimatedWebp.kt:3 |
| src/all/luscious | it | 80965277100704155 |  |  | blocked | native_bitmap_descramble | src/all/luscious/src/eu/kanade/tachiyomi/extension/all/luscious/AnimatedWebp.kt:3 |
| src/all/luscious | de | 5185485787190542529 |  |  | blocked | native_bitmap_descramble | src/all/luscious/src/eu/kanade/tachiyomi/extension/all/luscious/AnimatedWebp.kt:3 |
| src/all/luscious | fr | 151111346668901230 |  |  | blocked | native_bitmap_descramble | src/all/luscious/src/eu/kanade/tachiyomi/extension/all/luscious/AnimatedWebp.kt:3 |
| src/all/luscious | zh | 5200417794129414472 |  |  | blocked | native_bitmap_descramble | src/all/luscious/src/eu/kanade/tachiyomi/extension/all/luscious/AnimatedWebp.kt:3 |
| src/all/luscious | ko | 264934399418113929 |  |  | blocked | native_bitmap_descramble | src/all/luscious/src/eu/kanade/tachiyomi/extension/all/luscious/AnimatedWebp.kt:3 |
| src/all/luscious | other | 1383462828430089842 |  |  | blocked | native_bitmap_descramble | src/all/luscious/src/eu/kanade/tachiyomi/extension/all/luscious/AnimatedWebp.kt:3 |
| src/all/luscious | th | 2638955581892699679 |  |  | blocked | native_bitmap_descramble | src/all/luscious/src/eu/kanade/tachiyomi/extension/all/luscious/AnimatedWebp.kt:3 |
| src/all/luscious | all | 4625881812440927464 |  |  | blocked | native_bitmap_descramble | src/all/luscious/src/eu/kanade/tachiyomi/extension/all/luscious/AnimatedWebp.kt:3 |
| src/all/luscious | pt-BR | 5826725746643311801 |  |  | blocked | native_bitmap_descramble | src/all/luscious/src/eu/kanade/tachiyomi/extension/all/luscious/AnimatedWebp.kt:3 |
| src/all/magicaltranslators | en | 4033172788130537982 | guya | multisrc | passed |  | src/all/magicaltranslators |
| src/all/magicaltranslators | es | 8666919453546333116 | guya | multisrc | passed |  | src/all/magicaltranslators |
| src/all/magicaltranslators | pl | 1289819859468493242 | guya | multisrc | passed |  | src/all/magicaltranslators |
| src/all/manga18fx | all | 5575864808495704378 | yiimadara | multisrc | passed |  | src/all/manga18fx |
| src/all/manga18fx | en | 3157287889751723714 | yiimadara | multisrc | passed |  | src/all/manga18fx |
| src/all/manga18me | all | 1353606378087565589 | yiimadara | multisrc | passed |  | src/all/manga18me |
| src/all/manga18me | en | 6244055465910932489 | yiimadara | multisrc | passed |  | src/all/manga18me |
| src/all/mangaball | ar | 5763592680824441822 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | bg | 8745608410209813897 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | bn | 215476983335793342 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | ca | 9084885867242726177 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | cs | 7169636154814402936 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | da | 3523848676838462162 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | de | 1966498126669070992 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | el | 5586454452949519981 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | en | 1448906013733277368 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | es | 2111498029521981284 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | fa | 5041529786391483797 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | fi | 5403969342368317365 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | fr | 4804845656972446863 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | he | 2439898977058946574 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | hi | 3325308670866777803 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | hu | 34408487862399605 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | id | 2825403839562372201 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | it | 3556430745170330371 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | is | 7073775592097997189 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | ja | 3534664804437641640 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | ko | 6595061459576629533 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | kn | 8772354233322170397 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | ml | 4574102257618973368 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | ms | 8221555371810647857 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | ne | 615885128031081811 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | nl | 5484157652338210397 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | no | 3777339391626194173 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | pl | 5768573366655393544 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | pt-BR | 35546023386335815 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | ro | 3357030332736127152 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | ru | 7203647082681930008 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | sk | 8131533018433339643 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | sl | 1966275254426034210 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | sq | 7985165645382797194 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | sr | 4654428466578189678 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | sv | 4940984854904039527 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | ta | 1133911619191823359 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | th | 6778483817278233868 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | tr | 8648105733020574748 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | uk | 6193642890428176406 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | vi | 117702463567484484 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaball | zh | 1555837267200004397 |  |  | manual | unresolved_search_request | src/all/mangaball/src/eu/kanade/tachiyomi/extension/all/mangaball/MangaBall.kt:12 |
| src/all/mangaclub | ar | 224439213405552464 | mangaverse | multisrc | passed |  | src/all/mangaclub |
| src/all/mangaclub | de | 7534390656220325659 | mangaverse | multisrc | passed |  | src/all/mangaclub |
| src/all/mangaclub | en | 2120743680974118208 | mangaverse | multisrc | passed |  | src/all/mangaclub |
| src/all/mangaclub | es | 9147759804021677005 | mangaverse | multisrc | passed |  | src/all/mangaclub |
| src/all/mangaclub | fr | 7039072431421970690 | mangaverse | multisrc | passed |  | src/all/mangaclub |
| src/all/mangaclub | id | 3149019537516943992 | mangaverse | multisrc | passed |  | src/all/mangaclub |
| src/all/mangaclub | pt-BR | 275542576928346116 | mangaverse | multisrc | passed |  | src/all/mangaclub |
| src/all/mangaclub | ru | 7847594463323261003 | mangaverse | multisrc | passed |  | src/all/mangaclub |
| src/all/mangacrazy | all | 6812667365653325714 | madara | multisrc | passed |  | src/all/mangacrazy |
| src/all/mangadex | all | 6404943692147160087 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | af | 4638673959522768501 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | sq | 987803387023224960 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | ar | 3339599426223341161 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | az | 9127464796236242233 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | eu | 1553736397938752611 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | be | 3601180820582582605 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | bn | 4150470519566206911 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | bg | 5463447640980279236 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | my | 1347402746269051958 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | ca | 5860541308324630662 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | zh-Hans | 5148895169070562838 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | zh-Hant | 1493666528525752601 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | cv | 2072928884077964642 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | hr | 8548374501079910130 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | cs | 3578612018159256808 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | da | 425785191804166217 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | nl | 6750440049024086587 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | en | 2499283573021220255 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | eo | 2819252027406613931 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | et | 8773024089257004344 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | fil | 8578871918181236609 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | fi | 8254121249433835847 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | fr | 4505830566611664829 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | ka | 8952567078513962586 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | de | 5098537545549490547 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | el | 3260701926561129943 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | he | 1424273154577029558 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | hi | 6840513937945146538 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | hu | 4284949320785450865 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | ga | 3686775439235747344 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | id | 3807502156582598786 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | it | 1952071260038453057 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | ja | 1411768577036936240 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | jv | 1573550798452063564 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | kk | 8884149958776527952 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | ko | 3285208643537017688 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | la | 764587568075398530 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | lt | 737986167355114438 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | ms | 1471784905273036181 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | mn | 5967745367608513818 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | ne | 954368055061084457 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | no | 4872213291993424667 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | fa | 3781216447842245147 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | pl | 8033579885162383068 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | pt-BR | 2655149515337070132 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | pt | 5189216366882819742 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | ro | 4774459486579224459 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | ru | 2098905203823335614 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | sr | 3507378005483435886 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | sk | 2875503798326600410 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | es-419 | 4938773340256184018 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | es | 6400665728063187402 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | sv | 1145824452519314725 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | ta | 4273071356706429527 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | te | 6886894829142702925 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | th | 1713554459881080228 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | tr | 3846770256925560569 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | uk | 5779037855201976894 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | ur | 72800122520214493 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | uz | 2838715564514827672 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadex | vi | 9194073792736219759 |  | transpiled | passed |  | src/all/mangadex |
| src/all/mangadna | en | 5181311401760417052 | yiimadara | multisrc | passed |  | src/all/mangadna |
| src/all/mangadna | all | 6255493077716027174 | yiimadara | multisrc | passed |  | src/all/mangadna |
| src/all/mangadotnet | ar | 5133570518916566066 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | bn | 4728703871864086205 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | bg | 4621039982977056475 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | my | 8689086897953658974 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | zh | 4593442970144109426 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | zh-Hant | 2076066796458496830 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | cs | 182506561627032263 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | da | 522919629093846860 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | nl | 5339181991315919474 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | en | 5900936305360403385 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | tl | 5536176722691621839 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | fi | 7568879765052968178 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | fr | 6544312035114371248 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | ka | 7781185259229560796 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | de | 1739134904773959471 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | el | 6280808899001059050 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | he | 7524478288761759786 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | hi | 4686432307246610016 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | hu | 2744567066632059507 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | id | 8591108444263884327 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | it | 8788147393700258423 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | ja | 2305771977147956314 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | ko | 8733946525904795862 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | la | 5980076819966447323 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | lt | 3456620422576095825 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | ms | 2379671138411944871 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | mn | 9192319104809604483 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | no | 2111970709663576933 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | fa | 6840185760082019759 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | pl | 516446519459282312 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | pt | 1374245104599191336 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | pt-BR | 6883842335519142390 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | ro | 7223291528565862680 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | ru | 8911989140118399619 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | es | 1356109540530417190 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | es-419 | 5046796980408019790 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | sv | 4958143963089747877 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | th | 8348427309728988846 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | tr | 5964430973280552505 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | uk | 3578850460057110410 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | vi | 3741155905873931805 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | zu | 2441838299826051230 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | zh-tw | 7865090004429530491 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | yo | 4921151708715305490 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | uz | 5601626490491985162 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | ur | 7589823463254376799 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | tk | 8728081113036876931 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | to | 5231909047029777422 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | ti | 2687394203984331406 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | te | 8979608222684527323 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | ta | 1532736845269879240 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | tg | 3300379104794255539 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | ss | 9084839605166631973 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | sw | 5128179410899824788 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | so | 3424023259825994677 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | sl | 4524523410546767783 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | sk | 906841171861851373 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | si | 5151209771353483688 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | sd | 4791489272679823459 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | sn | 667651300545386994 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | st | 1437553406755071980 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | sh | 5247335489585035333 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | sr | 2958846473073557482 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | sm | 6438885774622850088 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | rm | 7682832424883392487 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | ps | 852113960420602047 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | ny | 5594683159745082451 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | ne | 1388001857060182903 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | mo | 4385496560007026082 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | mr | 2403752440512665902 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | mi | 1243113298307153697 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | mt | 763520574319176694 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | ml | 2065097680931770063 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | mg | 3095899732404101103 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | mk | 3378671539429193821 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | lb | 7371980305504255093 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | lv | 6496021153361901915 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | lo | 2817234851765014214 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | ky | 6432074668689969261 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | ku | 642272481774520917 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | kk | 3501653098098324330 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | kn | 735891950196570992 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | jv | 2450590764399511282 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | ga | 1990999442874191049 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | ig | 1212617635525738382 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | is | 7457818185508918624 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | ha | 7370016116750489216 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | ht | 4906990011623468194 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | gu | 7777361906352556467 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | gn | 2649563537157849825 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | gl | 9161576604389142963 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | fo | 403504858442756278 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | et | 7085366320872721673 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | eo | 3900938574086240284 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | hr | 6919139667129890361 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | cv | 466560170889971500 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | ceb | 1104434747623062236 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | ca | 4126429070202050423 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | km | 6558905765171140287 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | bs | 2106727426891515868 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | be | 6349207918477337222 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | eu | 2365190675047124388 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | az | 8740468699151734392 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | hy | 3389751853142685462 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | am | 1214640310680383515 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | sq | 5004953853361383266 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | af | 626361877295636066 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadotnet | ab | 4735885360393755385 |  | transpiled | passed |  | src/all/mangadotnet |
| src/all/mangadraft | all | 6866320578550428692 |  |  | manual | unresolved_search_request | src/all/mangadraft/src/eu/kanade/tachiyomi/extension/all/mangadraft/MangaDraft.kt:10 |
| src/all/mangafire | en | 6084907896154116083 |  |  | blocked | blocked_webview | src/all/mangafire/src/eu/kanade/tachiyomi/extension/all/mangafire/ChallengeSolverInterceptor.kt:84 |
| src/all/mangafire | es | 8098539940032331958 |  |  | blocked | blocked_webview | src/all/mangafire/src/eu/kanade/tachiyomi/extension/all/mangafire/ChallengeSolverInterceptor.kt:84 |
| src/all/mangafire | es-419 | 3849324770075062403 |  |  | blocked | blocked_webview | src/all/mangafire/src/eu/kanade/tachiyomi/extension/all/mangafire/ChallengeSolverInterceptor.kt:84 |
| src/all/mangafire | fr | 6228021941803932286 |  |  | blocked | blocked_webview | src/all/mangafire/src/eu/kanade/tachiyomi/extension/all/mangafire/ChallengeSolverInterceptor.kt:84 |
| src/all/mangafire | ja | 524110931382140732 |  |  | blocked | blocked_webview | src/all/mangafire/src/eu/kanade/tachiyomi/extension/all/mangafire/ChallengeSolverInterceptor.kt:84 |
| src/all/mangafire | pt | 758400875161895515 |  |  | blocked | blocked_webview | src/all/mangafire/src/eu/kanade/tachiyomi/extension/all/mangafire/ChallengeSolverInterceptor.kt:84 |
| src/all/mangafire | pt-BR | 7842137233968841729 |  |  | blocked | blocked_webview | src/all/mangafire/src/eu/kanade/tachiyomi/extension/all/mangafire/ChallengeSolverInterceptor.kt:84 |
| src/all/mangaforfree | en | 7450882931813509619 | madara | multisrc | passed |  | src/all/mangaforfree |
| src/all/mangaforfree | ko | 2115363546279045008 | madara | multisrc | passed |  | src/all/mangaforfree |
| src/all/mangaforfree | all | 3147518065805706 | madara | multisrc | passed |  | src/all/mangaforfree |
| src/all/mangalotus | all | 3924233836113798269 |  |  | manual | unresolved_search_request | src/all/mangalotus/src/eu/kanade/tachiyomi/extension/all/mangalotus/MangaLotus.kt:7 |
| src/all/mangalotus | en | 2494989395865456034 |  |  | manual | unresolved_search_request | src/all/mangalotus/src/eu/kanade/tachiyomi/extension/all/mangalotus/MangaLotus.kt:7 |
| src/all/mangalotus | ja | 2588058543256741171 |  |  | manual | unresolved_search_request | src/all/mangalotus/src/eu/kanade/tachiyomi/extension/all/mangalotus/MangaLotus.kt:7 |
| src/all/mangalotus | zh | 2267928987067042626 |  |  | manual | unresolved_search_request | src/all/mangalotus/src/eu/kanade/tachiyomi/extension/all/mangalotus/MangaLotus.kt:7 |
| src/all/mangalotus | ko | 6509838713522720941 |  |  | manual | unresolved_search_request | src/all/mangalotus/src/eu/kanade/tachiyomi/extension/all/mangalotus/MangaLotus.kt:7 |
| src/all/mangamillion | en | 5427621842719614942 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | zh-TW | 5892305961700928875 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | th | 2911411952354074492 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | fr | 4065610833485359391 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | ko-KR | 4577634664648892329 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | es | 8223155082496415999 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | it | 2734295754625319424 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | de | 5083522112166110729 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | pt-BR | 268819630254308822 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | es-MX | 2891770365728881681 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | zh-CN | 1593100200301948195 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | es-AR | 8091532565068406212 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | pl | 887261003174638631 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | vi | 915698175702500457 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | el | 8658975145651377636 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | sv | 4612647476728832671 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | tl | 924136623947569832 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | id | 1026064463101598575 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | hi | 6213822016958763806 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | km | 5282995690670742677 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | tr | 4359581031612948871 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | zh-HK | 4931345632004567033 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | cs | 7072636103024322731 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | ru | 9147091841035376048 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | pt | 7668176795520775072 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | ar | 8929911308540155494 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | ca | 15590040638864887 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | zu | 5551097741572713208 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | hu | 2315850565371135870 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | fi | 5584992036496630079 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | sr | 2666027548234219457 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | ro | 4441155752668321511 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | ms | 7011243828207286492 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | nl | 7289714396368196914 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | da | 929579237282545340 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | no | 6834657567401900124 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | af | 3631292524952989029 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | am | 2724363928085370876 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | as | 5387489493086876209 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | be | 74723524335557167 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | bg | 4216116073244413401 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | bho | 5558676463076824263 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | bo | 3018745948328779152 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | ceb | 8386412190074568800 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | cnr | 1589325780108086386 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | cy | 6358192501298664077 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | doi | 3338743057973942273 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | dv | 5117224405152253202 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | ee | 8543983008898706725 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | et | 6667796628019328824 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | eu | 1092903932409577182 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | ga | 5825756469321632200 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | gl | 4008356879355300750 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | gn | 112772419269752319 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | gu | 1475200675181211833 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | haw | 8931530813150822045 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | he | 6721398754773423468 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | hmn | 5979003215867695313 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | hr | 205807037691459493 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | hy | 552427325553042322 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | ig | 8941426273009664978 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | ilo | 5112376028850012057 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | is | 7396900340998325806 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | ka | 668705648188269062 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | kn | 5129348722421252665 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | kok | 1887628834357661808 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | la | 6172049937493802478 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | lb | 3446817490931327750 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | lg | 6781611018446292424 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | ln | 186474585481417758 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | lo | 1323735580513513869 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | lt | 8452234242377665525 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | lus | 2439033374206567907 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | lv | 928811675895839594 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | mai | 4523356718200470668 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | mg | 4309710104190905905 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | mi | 1086559103330444392 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | mk | 5359692889871618781 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | ml | 7641490256991935246 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | mn | 4536742856700281497 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | mni | 5811901247190415780 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | mr | 4345174336752891639 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | mt | 7787356654974754550 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | mww | 4800648865078737843 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | my | 1802992798406129052 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | ne | 6689704801281094754 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | nso | 5897946776363059777 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | ny | 4939099015813575199 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | or | 4981801343671181438 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | pa | 5588923649729104048 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | qu | 2249151303899858757 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | ro-MD | 9222598220899280074 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | rw | 4383326882432232725 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | sa | 8028445692840375802 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | sd | 8085814830678949590 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | si | 8389235245594996421 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | sk | 5129922190807736746 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | sl | 7699490908204038470 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | sm | 4823638889764957944 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | sn | 2498847956286711932 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | sw | 2214921022051163417 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | ta | 2387145796512839007 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | te | 3410467517391157548 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | ts | 8682211298851595282 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | uk | 4271245827756537297 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | xh | 2339118782898784757 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | yi | 5256277817512389247 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamillion | yo | 6036938223018876930 |  |  | blocked | blocked_image_crypto | src/all/mangamillion/src/eu/kanade/tachiyomi/extension/all/mangamillion/ImageInterceptor.kt:18 |
| src/all/mangamulti | tr | 4285486314572394667 | mangaverse | multisrc | passed |  | src/all/mangamulti |
| src/all/mangamulti | en | 7309212159933705862 | mangaverse | multisrc | passed |  | src/all/mangamulti |
| src/all/mangamulti | fr | 5330962775201048363 | mangaverse | multisrc | passed |  | src/all/mangamulti |
| src/all/mangamulti | es | 4781927734331776823 | mangaverse | multisrc | passed |  | src/all/mangamulti |
| src/all/mangamulti | ru | 7423224432435999454 | mangaverse | multisrc | passed |  | src/all/mangamulti |
| src/all/mangamulti | ar | 4120878138151019796 | mangaverse | multisrc | passed |  | src/all/mangamulti |
| src/all/mangamulti | pt-BR | 7372134775230993426 | mangaverse | multisrc | passed |  | src/all/mangamulti |
| src/all/mangaomega | en | 2894342535414560681 |  |  | manual | unresolved_search_request | src/all/mangaomega/src/eu/kanade/tachiyomi/extension/all/mangaomega/MangaOmega.kt:11 |
| src/all/mangaomega | es | 8289860289735224810 |  |  | manual | unresolved_search_request | src/all/mangaomega/src/eu/kanade/tachiyomi/extension/all/mangaomega/MangaOmega.kt:11 |
| src/all/mangaplus | en | 1998944621602463790 |  |  | manual | custom_interceptor_or_protocol | src/all/mangaplus/src/eu/kanade/tachiyomi/extension/all/mangaplus/MangaPlus.kt:16 |
| src/all/mangaplus | es | 1286073245950890830 |  |  | manual | custom_interceptor_or_protocol | src/all/mangaplus/src/eu/kanade/tachiyomi/extension/all/mangaplus/MangaPlus.kt:16 |
| src/all/mangaplus | fr | 7642759409549978864 |  |  | manual | custom_interceptor_or_protocol | src/all/mangaplus/src/eu/kanade/tachiyomi/extension/all/mangaplus/MangaPlus.kt:16 |
| src/all/mangaplus | id | 932564577108614127 |  |  | manual | custom_interceptor_or_protocol | src/all/mangaplus/src/eu/kanade/tachiyomi/extension/all/mangaplus/MangaPlus.kt:16 |
| src/all/mangaplus | pt-BR | 3444662672352788181 |  |  | manual | custom_interceptor_or_protocol | src/all/mangaplus/src/eu/kanade/tachiyomi/extension/all/mangaplus/MangaPlus.kt:16 |
| src/all/mangaplus | ru | 3520485566708512181 |  |  | manual | custom_interceptor_or_protocol | src/all/mangaplus/src/eu/kanade/tachiyomi/extension/all/mangaplus/MangaPlus.kt:16 |
| src/all/mangaplus | th | 6345211913721743017 |  |  | manual | custom_interceptor_or_protocol | src/all/mangaplus/src/eu/kanade/tachiyomi/extension/all/mangaplus/MangaPlus.kt:16 |
| src/all/mangaplus | vi | 4696259977267090434 |  |  | manual | custom_interceptor_or_protocol | src/all/mangaplus/src/eu/kanade/tachiyomi/extension/all/mangaplus/MangaPlus.kt:16 |
| src/all/mangaplus | de | 1893513843840146580 |  |  | manual | custom_interceptor_or_protocol | src/all/mangaplus/src/eu/kanade/tachiyomi/extension/all/mangaplus/MangaPlus.kt:16 |
| src/all/mangapluscreators | en | 4994699950662723787 |  |  | manual | unresolved_selectors | src/all/mangapluscreators/src/eu/kanade/tachiyomi/extension/all/mangapluscreators/MangaPlusCreators.kt:8 |
| src/all/mangapluscreators | es | 1894436225000314286 |  |  | manual | unresolved_selectors | src/all/mangapluscreators/src/eu/kanade/tachiyomi/extension/all/mangapluscreators/MangaPlusCreators.kt:8 |
| src/all/mangasincensura | es | 8689478728912123863 |  |  | blocked | blocked_dynamic_js | src/all/mangasincensura/src/eu/kanade/tachiyomi/extension/all/mangasincensura/MangasSinCensura.kt:93 |
| src/all/mangasincensura | en | 9019747441194723320 |  |  | blocked | blocked_dynamic_js | src/all/mangasincensura/src/eu/kanade/tachiyomi/extension/all/mangasincensura/MangasSinCensura.kt:93 |
| src/all/mangataro | en | 8358097306709528603 | mangataro |  | manual | unsupported_theme | src/all/mangataro/build.gradle.kts:11 |
| src/all/mangataro | pt-BR | 1304052096857017174 | mangataro |  | manual | unsupported_theme | src/all/mangataro/build.gradle.kts:11 |
| src/all/mangataro | it | 2621248926588127083 | mangataro |  | manual | unsupported_theme | src/all/mangataro/build.gradle.kts:11 |
| src/all/mangatoon | zh | 5676233752760414531 |  |  | manual | unresolved_search_request | src/all/mangatoon/src/eu/kanade/tachiyomi/extension/all/mangatoon/MangaToon.kt:9 |
| src/all/mangatoon | en | 4795663388852759880 |  |  | manual | unresolved_search_request | src/all/mangatoon/src/eu/kanade/tachiyomi/extension/all/mangatoon/MangaToon.kt:9 |
| src/all/mangatoon | id | 6572636034693050219 |  |  | manual | unresolved_search_request | src/all/mangatoon/src/eu/kanade/tachiyomi/extension/all/mangatoon/MangaToon.kt:9 |
| src/all/mangatoon | vi | 6849356311438092898 |  |  | manual | unresolved_search_request | src/all/mangatoon/src/eu/kanade/tachiyomi/extension/all/mangatoon/MangaToon.kt:9 |
| src/all/mangatoon | es | 958417049187203678 |  |  | manual | unresolved_search_request | src/all/mangatoon/src/eu/kanade/tachiyomi/extension/all/mangatoon/MangaToon.kt:9 |
| src/all/mangatoon | th | 6266226783871841407 |  |  | manual | unresolved_search_request | src/all/mangatoon/src/eu/kanade/tachiyomi/extension/all/mangatoon/MangaToon.kt:9 |
| src/all/mangatoon | fr | 6666752184827525866 |  |  | manual | unresolved_search_request | src/all/mangatoon/src/eu/kanade/tachiyomi/extension/all/mangatoon/MangaToon.kt:9 |
| src/all/mangatoon | pt-BR | 2064722193112934135 |  |  | manual | unresolved_search_request | src/all/mangatoon/src/eu/kanade/tachiyomi/extension/all/mangatoon/MangaToon.kt:9 |
| src/all/mangaup | en | 7689478295161479290 |  |  | blocked | blocked_image_crypto | src/all/mangaup/src/eu/kanade/tachiyomi/extension/all/mangaup/ImageInterceptor.kt:18 |
| src/all/mango | en | 2882993841250976719 |  |  | manual | custom_interceptor_or_protocol | src/all/mango/src/eu/kanade/tachiyomi/extension/all/mango/Mango.kt:15 |
| src/all/manhuarm | ar | 797946349800265191 | manhuarm |  | blocked | blocked_image_crypto | lib-multisrc/manhuarm/src/eu/kanade/tachiyomi/multisrc/manhuarm/Manhuarm.kt:266 |
| src/all/manhuarm | en | 7690709834650404718 | manhuarm |  | blocked | blocked_image_crypto | lib-multisrc/manhuarm/src/eu/kanade/tachiyomi/multisrc/manhuarm/Manhuarm.kt:266 |
| src/all/manhuarm | es | 8547169224512757621 | manhuarm |  | blocked | blocked_image_crypto | lib-multisrc/manhuarm/src/eu/kanade/tachiyomi/multisrc/manhuarm/Manhuarm.kt:266 |
| src/all/manhuarm | fr | 8537659881437820380 | manhuarm |  | blocked | blocked_image_crypto | lib-multisrc/manhuarm/src/eu/kanade/tachiyomi/multisrc/manhuarm/Manhuarm.kt:266 |
| src/all/manhuarm | id | 6421419166134585378 | manhuarm |  | blocked | blocked_image_crypto | lib-multisrc/manhuarm/src/eu/kanade/tachiyomi/multisrc/manhuarm/Manhuarm.kt:266 |
| src/all/manhuarm | it | 7611240442736670513 | manhuarm |  | blocked | blocked_image_crypto | lib-multisrc/manhuarm/src/eu/kanade/tachiyomi/multisrc/manhuarm/Manhuarm.kt:266 |
| src/all/manhuarm | pt-BR | 5618121635049025093 | manhuarm |  | blocked | blocked_image_crypto | lib-multisrc/manhuarm/src/eu/kanade/tachiyomi/multisrc/manhuarm/Manhuarm.kt:266 |
| src/all/manhwa18cc | en | 4841602236575491202 | yiimadara | multisrc | passed |  | src/all/manhwa18cc |
| src/all/manhwa18cc | ko | 6864643444164576223 | yiimadara | multisrc | passed |  | src/all/manhwa18cc |
| src/all/manhwa18cc | all | 993336618407081332 | yiimadara | multisrc | passed |  | src/all/manhwa18cc |
| src/all/manhwa18net | en | 687150405919946955 |  |  | manual | unresolved_selectors | src/all/manhwa18net/src/eu/kanade/tachiyomi/extension/all/manhwa18net/Manhwa18Net.kt:8 |
| src/all/manhwaclubnet | en | 6720687475375335817 | madara |  | manual | custom_kotlin_override | src/all/manhwaclubnet/src/eu/kanade/tachiyomi/extension/all/manhwaclubnet/ManhwaClubNet.kt:13 |
| src/all/manhwaclubnet | ko | 3482736208073357647 | madara |  | manual | custom_kotlin_override | src/all/manhwaclubnet/src/eu/kanade/tachiyomi/extension/all/manhwaclubnet/ManhwaClubNet.kt:13 |
| src/all/manhwadashraw | all | 5617855959190673282 | madara |  | blocked | blocked_webview | src/all/manhwadashraw/src/eu/kanade/tachiyomi/extension/all/manhwadashraw/ManhwaDashRaw.kt:48 |
| src/all/manta | en | 8753096034341798862 |  |  | manual | custom_interceptor_or_protocol | src/all/manta/src/eu/kanade/tachiyomi/extension/all/manta/MantaComics.kt:16 |
| src/all/manta | es | 2857546552946901153 |  |  | manual | custom_interceptor_or_protocol | src/all/manta/src/eu/kanade/tachiyomi/extension/all/manta/MantaComics.kt:16 |
| src/all/mayotune | en | 1480743237782384863 |  |  | manual | unresolved_search_request | src/all/mayotune/src/eu/kanade/tachiyomi/extension/all/mayotune/MayoTune.kt:7 |
| src/all/mayotune | ja | 6644592287307303034 |  |  | manual | unresolved_search_request | src/all/mayotune/src/eu/kanade/tachiyomi/extension/all/mayotune/MayoTune.kt:7 |
| src/all/metarthunter | all | 3567512546321944475 | masonry | multisrc | passed |  | src/all/metarthunter |
| src/all/miauscan | es | 2886862669347225416 | mangathemesia | multisrc | passed |  | src/all/miauscan |
| src/all/miauscan | pt-BR | 6705370418823255358 | mangathemesia | multisrc | passed |  | src/all/miauscan |
| src/all/misskon | all | 492049561920540214 |  | transpiled | passed |  | src/all/misskon |
| src/all/mitaku | all | 7541045796029140694 |  |  | manual | unresolved_selectors | src/all/mitaku/src/eu/kanade/tachiyomi/extension/all/mitaku/Mitaku.kt:8 |
| src/all/myreadingmanga | ar | 4864082317433034574 |  | transpiled | passed |  | src/all/myreadingmanga |
| src/all/myreadingmanga | id | 8842237058298566885 |  | transpiled | passed |  | src/all/myreadingmanga |
| src/all/myreadingmanga | zh | 8339625080404115366 |  | transpiled | passed |  | src/all/myreadingmanga |
| src/all/myreadingmanga | en | 6318378620301107421 |  | transpiled | passed |  | src/all/myreadingmanga |
| src/all/myreadingmanga | de | 2084769296792806394 |  | transpiled | passed |  | src/all/myreadingmanga |
| src/all/myreadingmanga | it | 3371822795753272045 |  | transpiled | passed |  | src/all/myreadingmanga |
| src/all/myreadingmanga | ja | 7616097631685192755 |  | transpiled | passed |  | src/all/myreadingmanga |
| src/all/myreadingmanga | ko | 8341594492961776810 |  | transpiled | passed |  | src/all/myreadingmanga |
| src/all/myreadingmanga | pt-BR | 7097816699537539700 |  | transpiled | passed |  | src/all/myreadingmanga |
| src/all/myreadingmanga | ru | 4213491422253699699 |  | transpiled | passed |  | src/all/myreadingmanga |
| src/all/myreadingmanga | es | 3547244847403070407 |  | transpiled | passed |  | src/all/myreadingmanga |
| src/all/myreadingmanga | tr | 164535712016830416 |  | transpiled | passed |  | src/all/myreadingmanga |
| src/all/myreadingmanga | vi | 4129272632455883902 |  | transpiled | passed |  | src/all/myreadingmanga |
| src/all/naisho | all | 246007156644245992 |  |  | manual | unresolved_search_request | src/all/naisho/src/eu/kanade/tachiyomi/extension/all/naisho/Naisho.kt:9 |
| src/all/nakedpics | all | 6711216111994206341 |  |  | manual | unresolved_search_request | src/all/nakedpics/src/eu/kanade/tachiyomi/extension/all/nakedpics/NakedPics.kt:9 |
| src/all/namicomi | en | 6815287454679474132 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | ar | 7830959603474646022 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | bg | 7871287213449294583 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | ca | 5335008997233394468 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | zh-Hans | 1163192659786040070 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | zh-Hant | 7859611418350123856 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | cs | 2037282477963681758 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | da | 7548417938714777333 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | fil | 7846542287071503597 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | fr | 2688801006759321823 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | de | 6619013782987672377 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | he | 961340698570426919 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | hi | 5974308089281665684 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | hu | 7787558791584052317 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | id | 1325956500558078102 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | it | 5975471501347973768 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | ja | 6873060443067341608 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | ko | 1524915323009957887 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | ms | 6113965282317121452 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | pl | 5296681357952677059 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | pt-BR | 1401973320108574400 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | pt | 4804474291848639489 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | ru | 296214928329015811 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | es-419 | 3720618907480183068 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | es | 7482985666811016125 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | th | 6825567325220655211 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | tr | 1404231504220588104 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/namicomi | uk | 7458865308108369667 |  |  | blocked | blocked_webview | src/all/namicomi/src/eu/kanade/tachiyomi/extension/all/namicomi/NamiComi.kt:545 |
| src/all/networkshare | all | 73316654420445950 |  |  | manual | custom_interceptor_or_protocol | src/all/networkshare/src/eu/kanade/tachiyomi/extension/all/networkshare/NetworkShare.kt:12 |
| src/all/networkshare | all | 4148417041769313906 |  |  | manual | custom_interceptor_or_protocol | src/all/networkshare/src/eu/kanade/tachiyomi/extension/all/networkshare/NetworkShare.kt:12 |
| src/all/networkshare | all | 6392810705613023115 |  |  | manual | custom_interceptor_or_protocol | src/all/networkshare/src/eu/kanade/tachiyomi/extension/all/networkshare/NetworkShare.kt:12 |
| src/all/nhentaicom | all | 9165839893600661480 | hentaihand | multisrc | passed |  | src/all/nhentaicom |
| src/all/nhentaicom | zh | 8504927104562262528 | hentaihand | multisrc | passed |  | src/all/nhentaicom |
| src/all/nhentaicom | en | 5591830863732393712 | hentaihand | multisrc | passed |  | src/all/nhentaicom |
| src/all/nhentaicom | ja | 8148939977393580424 | hentaihand | multisrc | passed |  | src/all/nhentaicom |
| src/all/nhentaicom | other | 5817327335315373850 | hentaihand | multisrc | passed |  | src/all/nhentaicom |
| src/all/nhentaicom | ar | 1773653553472615327 | hentaihand | multisrc | passed |  | src/all/nhentaicom |
| src/all/nhentaicom | jv | 4984830439465026319 | hentaihand | multisrc | passed |  | src/all/nhentaicom |
| src/all/nhentaicom | bg | 5355858532116403799 | hentaihand | multisrc | passed |  | src/all/nhentaicom |
| src/all/nhentaicom | cs | 1144495813995437124 | hentaihand | multisrc | passed |  | src/all/nhentaicom |
| src/all/nhentaicom | uk | 1872394332504252034 | hentaihand | multisrc | passed |  | src/all/nhentaicom |
| src/all/nhentaicom | sk | 8189813976393792973 | hentaihand | multisrc | passed |  | src/all/nhentaicom |
| src/all/nhentaicom | eo | 5464986831390726554 | hentaihand | multisrc | passed |  | src/all/nhentaicom |
| src/all/nhentaicom | mn | 3640686393110022124 | hentaihand | multisrc | passed |  | src/all/nhentaicom |
| src/all/nhentaicom | la | 6750311061190710079 | hentaihand | multisrc | passed |  | src/all/nhentaicom |
| src/all/nhentaicom | ceb | 8306394815737846919 | hentaihand | multisrc | passed |  | src/all/nhentaicom |
| src/all/nhentaicom | tl | 4352420071178605258 | hentaihand | multisrc | passed |  | src/all/nhentaicom |
| src/all/nhentaicom | tr | 6423038744951581148 | hentaihand | multisrc | passed |  | src/all/nhentaicom |
| src/all/nhentaicom | sr | 1001519209586733699 | hentaihand | multisrc | passed |  | src/all/nhentaicom |
| src/all/nhentaicom | el | 6038464145206378323 | hentaihand | multisrc | passed |  | src/all/nhentaicom |
| src/all/nhentaito | en | 1911624300824763845 | galleryadults |  | manual | custom_kotlin_override | src/all/nhentaito/src/eu/kanade/tachiyomi/extension/all/nhentaito/NHentaiTo.kt:41 |
| src/all/nhentaito | ja | 2472948389653215607 | galleryadults |  | manual | custom_kotlin_override | src/all/nhentaito/src/eu/kanade/tachiyomi/extension/all/nhentaito/NHentaiTo.kt:41 |
| src/all/nhentaito | zh | 79691962210322609 | galleryadults |  | manual | custom_kotlin_override | src/all/nhentaito/src/eu/kanade/tachiyomi/extension/all/nhentaito/NHentaiTo.kt:41 |
| src/all/nhentaito | ko | 874357157692405334 | galleryadults |  | manual | custom_kotlin_override | src/all/nhentaito/src/eu/kanade/tachiyomi/extension/all/nhentaito/NHentaiTo.kt:41 |
| src/all/nhentaito | all | 7910220811455615939 | galleryadults |  | manual | custom_kotlin_override | src/all/nhentaito/src/eu/kanade/tachiyomi/extension/all/nhentaito/NHentaiTo.kt:41 |
| src/all/nhentaiwebsite | en | 4655985745385044320 | galleryadults |  | manual | custom_kotlin_override | src/all/nhentaiwebsite/src/eu/kanade/tachiyomi/extension/all/nhentaiwebsite/NHentaiWebsite.kt:74 |
| src/all/nhentaiwebsite | ja | 6228596842624000114 | galleryadults |  | manual | custom_kotlin_override | src/all/nhentaiwebsite/src/eu/kanade/tachiyomi/extension/all/nhentaiwebsite/NHentaiWebsite.kt:74 |
| src/all/nhentaiwebsite | zh | 3013250050770943786 | galleryadults |  | manual | custom_kotlin_override | src/all/nhentaiwebsite/src/eu/kanade/tachiyomi/extension/all/nhentaiwebsite/NHentaiWebsite.kt:74 |
| src/all/nhentaixxx | en | 1759845183972082995 | galleryadults | multisrc | passed |  | src/all/nhentaixxx |
| src/all/nhentaixxx | ja | 5939253174175011564 | galleryadults | multisrc | passed |  | src/all/nhentaixxx |
| src/all/nhentaixxx | zh | 560822675588930101 | galleryadults | multisrc | passed |  | src/all/nhentaixxx |
| src/all/nhentaixxx | all | 2384499981488817067 | galleryadults | multisrc | passed |  | src/all/nhentaixxx |
| src/all/nhentaiyaoi | all | 8357440793543203648 | madara |  | manual | custom_kotlin_override | src/all/nhentaiyaoi/src/eu/kanade/tachiyomi/extension/all/nhentaiyaoi/NhentaiYaoi.kt:41 |
| src/all/niadd | pt-BR | 7623485147777438032 |  |  | manual | custom_interceptor_or_protocol | src/all/niadd/src/eu/kanade/tachiyomi/extension/all/niadd/Niadd.kt:9 |
| src/all/niadd | en | 6237269852978906906 |  |  | manual | custom_interceptor_or_protocol | src/all/niadd/src/eu/kanade/tachiyomi/extension/all/niadd/Niadd.kt:9 |
| src/all/niadd | es | 1369970040009723082 |  |  | manual | custom_interceptor_or_protocol | src/all/niadd/src/eu/kanade/tachiyomi/extension/all/niadd/Niadd.kt:9 |
| src/all/niadd | it | 8223107200339513324 |  |  | manual | custom_interceptor_or_protocol | src/all/niadd/src/eu/kanade/tachiyomi/extension/all/niadd/Niadd.kt:9 |
| src/all/niadd | ru | 1044418267385230402 |  |  | manual | custom_interceptor_or_protocol | src/all/niadd/src/eu/kanade/tachiyomi/extension/all/niadd/Niadd.kt:9 |
| src/all/niadd | de | 3358885026101433827 |  |  | manual | custom_interceptor_or_protocol | src/all/niadd/src/eu/kanade/tachiyomi/extension/all/niadd/Niadd.kt:9 |
| src/all/niadd | fr | 2892666872128744723 |  |  | manual | custom_interceptor_or_protocol | src/all/niadd/src/eu/kanade/tachiyomi/extension/all/niadd/Niadd.kt:9 |
| src/all/novelcool | en | 7570101320206504111 |  |  | manual | custom_interceptor_or_protocol | src/all/novelcool/src/eu/kanade/tachiyomi/extension/all/novelcool/NovelCool.kt:14 |
| src/all/novelcool | es | 438359803442833644 |  |  | manual | custom_interceptor_or_protocol | src/all/novelcool/src/eu/kanade/tachiyomi/extension/all/novelcool/NovelCool.kt:14 |
| src/all/novelcool | de | 4806085996472938237 |  |  | manual | custom_interceptor_or_protocol | src/all/novelcool/src/eu/kanade/tachiyomi/extension/all/novelcool/NovelCool.kt:14 |
| src/all/novelcool | ru | 2000643041937250352 |  |  | manual | custom_interceptor_or_protocol | src/all/novelcool/src/eu/kanade/tachiyomi/extension/all/novelcool/NovelCool.kt:14 |
| src/all/novelcool | it | 1430309870605719983 |  |  | manual | custom_interceptor_or_protocol | src/all/novelcool/src/eu/kanade/tachiyomi/extension/all/novelcool/NovelCool.kt:14 |
| src/all/novelcool | pt-BR | 2431307934077353736 |  |  | manual | custom_interceptor_or_protocol | src/all/novelcool/src/eu/kanade/tachiyomi/extension/all/novelcool/NovelCool.kt:14 |
| src/all/novelcool | fr | 1619259951234748770 |  |  | manual | custom_interceptor_or_protocol | src/all/novelcool/src/eu/kanade/tachiyomi/extension/all/novelcool/NovelCool.kt:14 |
| src/all/nsfwalbum | all | 1404262796856244305 |  |  | manual | custom_interceptor_or_protocol | src/all/nsfwalbum/src/eu/kanade/tachiyomi/extension/all/nsfwalbum/NSFWalbum.kt:7 |
| src/all/onepiecefans | es | 3010838382018156522 |  |  | manual | unresolved_search_request | src/all/onepiecefans/src/eu/kanade/tachiyomi/extension/all/onepiecefans/OnePieceFans.kt:12 |
| src/all/onepiecefans | en | 6602141352900990132 |  |  | manual | unresolved_search_request | src/all/onepiecefans/src/eu/kanade/tachiyomi/extension/all/onepiecefans/OnePieceFans.kt:12 |
| src/all/onisaga | all | 8616495687402045560 |  |  | manual | custom_interceptor_or_protocol | src/all/onisaga/src/eu/kanade/tachiyomi/extension/all/onisaga/OniSaga.kt:15 |
| src/all/onisaga | en | 2644848669022862951 |  |  | manual | custom_interceptor_or_protocol | src/all/onisaga/src/eu/kanade/tachiyomi/extension/all/onisaga/OniSaga.kt:15 |
| src/all/onisaga | fr | 5431409047697637162 |  |  | manual | custom_interceptor_or_protocol | src/all/onisaga/src/eu/kanade/tachiyomi/extension/all/onisaga/OniSaga.kt:15 |
| src/all/onisaga | ja | 5205171098698400162 |  |  | manual | custom_interceptor_or_protocol | src/all/onisaga/src/eu/kanade/tachiyomi/extension/all/onisaga/OniSaga.kt:15 |
| src/all/onisaga | pt-BR | 5348722599884573141 |  |  | manual | custom_interceptor_or_protocol | src/all/onisaga/src/eu/kanade/tachiyomi/extension/all/onisaga/OniSaga.kt:15 |
| src/all/onisaga | pt | 3793216737618759530 |  |  | manual | custom_interceptor_or_protocol | src/all/onisaga/src/eu/kanade/tachiyomi/extension/all/onisaga/OniSaga.kt:15 |
| src/all/onisaga | es-419 | 5869426157802671832 |  |  | manual | custom_interceptor_or_protocol | src/all/onisaga/src/eu/kanade/tachiyomi/extension/all/onisaga/OniSaga.kt:15 |
| src/all/onisaga | es | 9030342464252097773 |  |  | manual | custom_interceptor_or_protocol | src/all/onisaga/src/eu/kanade/tachiyomi/extension/all/onisaga/OniSaga.kt:15 |
| src/all/onlyhaven | all | 9216042300874903336 |  |  | manual | unresolved_search_request | src/all/onlyhaven/src/eu/kanade/tachiyomi/extension/all/onlyhaven/OnlyHaven.kt:12 |
| src/all/ososedki | all | 703138310497011533 |  |  | manual | custom_interceptor_or_protocol | src/all/ososedki/src/eu/kanade/tachiyomi/extension/all/ososedki/Interceptor.kt:3 |
| src/all/pandachaika | all | 8212157560459310944 |  |  | manual | custom_interceptor_or_protocol | src/all/pandachaika/src/eu/kanade/tachiyomi/extension/all/pandachaika/PandaChaika.kt:7 |
| src/all/pandachaika | en | 3599272016034823454 |  |  | manual | custom_interceptor_or_protocol | src/all/pandachaika/src/eu/kanade/tachiyomi/extension/all/pandachaika/PandaChaika.kt:7 |
| src/all/pandachaika | zh | 7139811400769884559 |  |  | manual | custom_interceptor_or_protocol | src/all/pandachaika/src/eu/kanade/tachiyomi/extension/all/pandachaika/PandaChaika.kt:7 |
| src/all/pandachaika | ja | 3512076228855715276 |  |  | manual | custom_interceptor_or_protocol | src/all/pandachaika/src/eu/kanade/tachiyomi/extension/all/pandachaika/PandaChaika.kt:7 |
| src/all/pandachaika | id | 2553504349329211397 |  |  | manual | custom_interceptor_or_protocol | src/all/pandachaika/src/eu/kanade/tachiyomi/extension/all/pandachaika/PandaChaika.kt:7 |
| src/all/pawchive | all | 4284527942812494681 | kemono |  | manual | unsupported_theme | src/all/pawchive/build.gradle.kts:11 |
| src/all/peppercarrot | all | 279282683217001983 |  |  | manual | unresolved_search_request | src/all/peppercarrot/src/eu/kanade/tachiyomi/extension/all/peppercarrot/PepperCarrot.kt:10 |
| src/all/photos18 | all | 225835804698740720 |  |  | manual | unresolved_search_request | src/all/photos18/src/eu/kanade/tachiyomi/extension/all/photos18/Photos18.kt:11 |
| src/all/pixiv | en | 4964829535501435742 |  |  | manual | unresolved_search_request | src/all/pixiv/src/eu/kanade/tachiyomi/extension/all/pixiv/Pixiv.kt:11 |
| src/all/pixiv | ja | 2134233417037741790 |  |  | manual | unresolved_search_request | src/all/pixiv/src/eu/kanade/tachiyomi/extension/all/pixiv/Pixiv.kt:11 |
| src/all/pixiv | zh | 6934645150441404855 |  |  | manual | unresolved_search_request | src/all/pixiv/src/eu/kanade/tachiyomi/extension/all/pixiv/Pixiv.kt:11 |
| src/all/pixiv | zh-tw | 7732030561788182970 |  |  | manual | unresolved_search_request | src/all/pixiv/src/eu/kanade/tachiyomi/extension/all/pixiv/Pixiv.kt:11 |
| src/all/pixiv | ko | 5123765142540943901 |  |  | manual | unresolved_search_request | src/all/pixiv/src/eu/kanade/tachiyomi/extension/all/pixiv/Pixiv.kt:11 |
| src/all/playmatehunter | all | 1082062847119890629 | masonry | multisrc | passed |  | src/all/playmatehunter |
| src/all/plumics | fr | 6064081531524027890 |  |  | manual | unresolved_json_mapping | src/all/plumics/src/eu/kanade/tachiyomi/extension/all/plumics/Plumics.kt:9 |
| src/all/plumics | en | 6032776058439691872 |  |  | manual | unresolved_json_mapping | src/all/plumics/src/eu/kanade/tachiyomi/extension/all/plumics/Plumics.kt:9 |
| src/all/plumics | es | 70765312798086453 |  |  | manual | unresolved_json_mapping | src/all/plumics/src/eu/kanade/tachiyomi/extension/all/plumics/Plumics.kt:9 |
| src/all/pornpics | en | 1459635082044256286 |  |  | manual | unresolved_search_request | src/all/pornpics/src/eu/kanade/tachiyomi/extension/all/pornpics/PornPics.kt:12 |
| src/all/pornpics | zh | 7079014519404224786 |  |  | manual | unresolved_search_request | src/all/pornpics/src/eu/kanade/tachiyomi/extension/all/pornpics/PornPics.kt:12 |
| src/all/pornpics | es | 2780049974046464526 |  |  | manual | unresolved_search_request | src/all/pornpics/src/eu/kanade/tachiyomi/extension/all/pornpics/PornPics.kt:12 |
| src/all/pornpics | de | 7525122656976466135 |  |  | manual | unresolved_search_request | src/all/pornpics/src/eu/kanade/tachiyomi/extension/all/pornpics/PornPics.kt:12 |
| src/all/pornpics | fr | 1811020652695548403 |  |  | manual | unresolved_search_request | src/all/pornpics/src/eu/kanade/tachiyomi/extension/all/pornpics/PornPics.kt:12 |
| src/all/pornpics | it | 5665224319388354154 |  |  | manual | unresolved_search_request | src/all/pornpics/src/eu/kanade/tachiyomi/extension/all/pornpics/PornPics.kt:12 |
| src/all/pornpics | ru | 6286909977307030053 |  |  | manual | unresolved_search_request | src/all/pornpics/src/eu/kanade/tachiyomi/extension/all/pornpics/PornPics.kt:12 |
| src/all/pornpics | ja | 1918812460576284253 |  |  | manual | unresolved_search_request | src/all/pornpics/src/eu/kanade/tachiyomi/extension/all/pornpics/PornPics.kt:12 |
| src/all/pornsticky | all | 5052420760211841842 |  |  | manual | unresolved_search_request | src/all/pornsticky/src/eu/kanade/tachiyomi/extension/all/pornsticky/PornSticky.kt:10 |
| src/all/projectsuki | all | 8965918600406781666 |  |  | manual | unresolved_search_request | src/all/projectsuki/src/eu/kanade/tachiyomi/extension/all/projectsuki/ProjectSuki.kt:11 |
| src/all/qtoonunoriginal | en | 7737368858056367259 |  |  | manual | unresolved_search_request | src/all/qtoonunoriginal/src/eu/kanade/tachiyomi/extension/all/qtoonunoriginal/QtoonUnoriginal.kt:8 |
| src/all/qtoonunoriginal | es | 2899806380745042388 |  |  | manual | unresolved_search_request | src/all/qtoonunoriginal/src/eu/kanade/tachiyomi/extension/all/qtoonunoriginal/QtoonUnoriginal.kt:8 |
| src/all/qtoonunoriginal | fr | 632251902725479642 |  |  | manual | unresolved_search_request | src/all/qtoonunoriginal/src/eu/kanade/tachiyomi/extension/all/qtoonunoriginal/QtoonUnoriginal.kt:8 |
| src/all/qtoonunoriginal | pt-BR | 4901123399146575201 |  |  | manual | unresolved_search_request | src/all/qtoonunoriginal/src/eu/kanade/tachiyomi/extension/all/qtoonunoriginal/QtoonUnoriginal.kt:8 |
| src/all/rawkumame | en | 5509878196968851775 |  |  | blocked | native_bitmap_descramble | src/all/rawkumame/src/eu/kanade/tachiyomi/extension/all/rawkumame/TextOverlayInterceptor.kt:3 |
| src/all/rawkumame | es | 3962273475579482161 |  |  | blocked | native_bitmap_descramble | src/all/rawkumame/src/eu/kanade/tachiyomi/extension/all/rawkumame/TextOverlayInterceptor.kt:3 |
| src/all/rokuhentai | all | 6773816792833894188 |  |  | manual | unresolved_search_request | src/all/rokuhentai/src/eu/kanade/tachiyomi/extension/all/rokuhentai/RokuHentai.kt:11 |
| src/all/rule34 | all | 6421345590175893162 |  |  | manual | unresolved_search_request | src/all/rule34/src/eu/kanade/tachiyomi/extension/all/rule34/Rule34.kt:13 |
| src/all/sandraandwoo | de | 8111958912268118735 |  |  | manual | unresolved_search_request | src/all/sandraandwoo/src/eu/kanade/tachiyomi/extension/all/sandraandwoo/SandraAndWoo.kt:7 |
| src/all/sandraandwoo | en | 8566345145646340492 |  |  | manual | unresolved_search_request | src/all/sandraandwoo/src/eu/kanade/tachiyomi/extension/all/sandraandwoo/SandraAndWoo.kt:7 |
| src/all/sankakucomplex | all | 3055331830444123651 |  |  | manual | custom_interceptor_or_protocol | src/all/sankakucomplex/src/eu/kanade/tachiyomi/extension/all/sankakucomplex/SankakuComplex.kt:11 |
| src/all/saymanhwa | ar | 7915151531599641879 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | ar | 8656057657953253875 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | de | 718198470352266702 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | de | 2359706315597130352 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | en | 160957764321519511 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | en | 2550435243743833052 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | es | 4746791862486594870 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | es | 1068327431025196131 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | fil | 8842126332542772866 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | fil | 9102369228946215108 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | fr | 1085765242853690038 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | fr | 2543172976701949017 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | id | 2860030111448556554 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | id | 7296443789601785456 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | ja | 3346867097478116902 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | ja | 8859801074806913109 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | pt | 6718937619873538111 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | pt | 2446410753629858618 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | th | 3836842608420894997 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | th | 3919309447326796331 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | vi | 8278038049426902994 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | vi | 3058494338487277477 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | zh-Hans | 6326978194357900073 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | zh-Hans | 6142980169750450846 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | zh-Hant | 9161706686520081002 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/saymanhwa | zh-Hant | 2965005857105803235 |  | transpiled | passed |  | src/all/saymanhwa |
| src/all/seanime | all | 1489296881212382145 |  |  | manual | custom_interceptor_or_protocol | src/all/seanime/src/eu/kanade/tachiyomi/extension/all/seanime/Seanime.kt:14 |
| src/all/seinagi | en | 89967806248598714 | foolslide | multisrc | passed |  | src/all/seinagi |
| src/all/seinagi | es | 7420083686986747493 | foolslide | multisrc | passed |  | src/all/seinagi |
| src/all/seinagi | es | 6038504732416624502 | foolslide | multisrc | passed |  | src/all/seinagi |
| src/all/seraphicdeviltry | en | 5395306515630347602 | madara | multisrc | passed |  | src/all/seraphicdeviltry |
| src/all/seraphicdeviltry | es | 6626112947749020527 | madara | multisrc | passed |  | src/all/seraphicdeviltry |
| src/all/sexkomix2 | en | 3877278900974745213 |  |  | manual | unresolved_search_request | src/all/sexkomix2/src/eu/kanade/tachiyomi/extension/all/sexkomix2/SexKomix2.kt:8 |
| src/all/sexkomix2 | es | 4891302486480848697 |  |  | manual | unresolved_search_request | src/all/sexkomix2/src/eu/kanade/tachiyomi/extension/all/sexkomix2/SexKomix2.kt:8 |
| src/all/sexkomix2 | pt | 4410794784958912887 |  |  | manual | unresolved_search_request | src/all/sexkomix2/src/eu/kanade/tachiyomi/extension/all/sexkomix2/SexKomix2.kt:8 |
| src/all/sexkomix2 | de | 6301699577565182480 |  |  | manual | unresolved_search_request | src/all/sexkomix2/src/eu/kanade/tachiyomi/extension/all/sexkomix2/SexKomix2.kt:8 |
| src/all/sexkomix2 | ru | 3754032734031888339 |  |  | manual | unresolved_search_request | src/all/sexkomix2/src/eu/kanade/tachiyomi/extension/all/sexkomix2/SexKomix2.kt:8 |
| src/all/simplyhentai | en | 298934354390867671 |  |  | manual | unresolved_search_request | src/all/simplyhentai/src/eu/kanade/tachiyomi/extension/all/simplyhentai/SimplyHentai.kt:11 |
| src/all/simplyhentai | ja | 752674984993743406 |  |  | manual | unresolved_search_request | src/all/simplyhentai/src/eu/kanade/tachiyomi/extension/all/simplyhentai/SimplyHentai.kt:11 |
| src/all/simplyhentai | zh | 6411097384584116028 |  |  | manual | unresolved_search_request | src/all/simplyhentai/src/eu/kanade/tachiyomi/extension/all/simplyhentai/SimplyHentai.kt:11 |
| src/all/simplyhentai | ko | 5425671014693930239 |  |  | manual | unresolved_search_request | src/all/simplyhentai/src/eu/kanade/tachiyomi/extension/all/simplyhentai/SimplyHentai.kt:11 |
| src/all/simplyhentai | es | 666623320329622877 |  |  | manual | unresolved_search_request | src/all/simplyhentai/src/eu/kanade/tachiyomi/extension/all/simplyhentai/SimplyHentai.kt:11 |
| src/all/simplyhentai | ru | 5942590313591365439 |  |  | manual | unresolved_search_request | src/all/simplyhentai/src/eu/kanade/tachiyomi/extension/all/simplyhentai/SimplyHentai.kt:11 |
| src/all/simplyhentai | fr | 4451316190554848827 |  |  | manual | unresolved_search_request | src/all/simplyhentai/src/eu/kanade/tachiyomi/extension/all/simplyhentai/SimplyHentai.kt:11 |
| src/all/simplyhentai | de | 5791709100642569951 |  |  | manual | unresolved_search_request | src/all/simplyhentai/src/eu/kanade/tachiyomi/extension/all/simplyhentai/SimplyHentai.kt:11 |
| src/all/simplyhentai | it | 9142653224816805805 |  |  | manual | unresolved_search_request | src/all/simplyhentai/src/eu/kanade/tachiyomi/extension/all/simplyhentai/SimplyHentai.kt:11 |
| src/all/simplyhentai | pl | 2725673328914321866 |  |  | manual | unresolved_search_request | src/all/simplyhentai/src/eu/kanade/tachiyomi/extension/all/simplyhentai/SimplyHentai.kt:11 |
| src/all/stashapp | all | 4332882684116196542 |  |  | manual | custom_interceptor_or_protocol | src/all/stashapp/src/eu/kanade/tachiyomi/extension/all/stashapp/StashApp.kt:12 |
| src/all/susunova | all | 7992964878104442620 |  |  | manual | unresolved_search_request | src/all/susunova/src/eu/kanade/tachiyomi/extension/all/susunova/Susunova.kt:8 |
| src/all/swarm | en | 7695050792030357361 |  |  | manual | unsupported_crypto_flow | src/all/swarm/src/eu/kanade/tachiyomi/extension/all/swarm/Swarm.kt:14 |
| src/all/swarm | es | 8371905513614203015 |  |  | manual | unsupported_crypto_flow | src/all/swarm/src/eu/kanade/tachiyomi/extension/all/swarm/Swarm.kt:14 |
| src/all/swarm | es-419 | 8444178327069169054 |  |  | manual | unsupported_crypto_flow | src/all/swarm/src/eu/kanade/tachiyomi/extension/all/swarm/Swarm.kt:14 |
| src/all/swarm | fr | 6651925182941355310 |  |  | manual | unsupported_crypto_flow | src/all/swarm/src/eu/kanade/tachiyomi/extension/all/swarm/Swarm.kt:14 |
| src/all/swarm | id | 2526207649120912532 |  |  | manual | unsupported_crypto_flow | src/all/swarm/src/eu/kanade/tachiyomi/extension/all/swarm/Swarm.kt:14 |
| src/all/swarm | ko | 3833934207520015622 |  |  | manual | unsupported_crypto_flow | src/all/swarm/src/eu/kanade/tachiyomi/extension/all/swarm/Swarm.kt:14 |
| src/all/swarm | pl | 7891324774646423787 |  |  | manual | unsupported_crypto_flow | src/all/swarm/src/eu/kanade/tachiyomi/extension/all/swarm/Swarm.kt:14 |
| src/all/swarm | pt-BR | 2379543450603951409 |  |  | manual | unsupported_crypto_flow | src/all/swarm/src/eu/kanade/tachiyomi/extension/all/swarm/Swarm.kt:14 |
| src/all/swarm | ru | 4856362822234453672 |  |  | manual | unsupported_crypto_flow | src/all/swarm/src/eu/kanade/tachiyomi/extension/all/swarm/Swarm.kt:14 |
| src/all/swarm | th | 1130156635017499693 |  |  | manual | unsupported_crypto_flow | src/all/swarm/src/eu/kanade/tachiyomi/extension/all/swarm/Swarm.kt:14 |
| src/all/swarm | tr | 8800126243432184157 |  |  | manual | unsupported_crypto_flow | src/all/swarm/src/eu/kanade/tachiyomi/extension/all/swarm/Swarm.kt:14 |
| src/all/swarm | vi | 2686427454710368146 |  |  | manual | unsupported_crypto_flow | src/all/swarm/src/eu/kanade/tachiyomi/extension/all/swarm/Swarm.kt:14 |
| src/all/swarm | zh | 4054994833878525767 |  |  | manual | unsupported_crypto_flow | src/all/swarm/src/eu/kanade/tachiyomi/extension/all/swarm/Swarm.kt:14 |
| src/all/swordmangas | es | 1932567923574648765 |  |  | manual | unresolved_search_request | src/all/swordmangas/src/eu/kanade/tachiyomi/extension/all/swordmangas/SwordMangas.kt:8 |
| src/all/swordmangas | en | 6517303589557585080 |  |  | manual | unresolved_search_request | src/all/swordmangas/src/eu/kanade/tachiyomi/extension/all/swordmangas/SwordMangas.kt:8 |
| src/all/sxypix | all | 2675708767508746065 |  |  | manual | custom_interceptor_or_protocol | src/all/sxypix/src/eu/kanade/tachiyomi/extension/all/sxypix/SxyPix.kt:12 |
| src/all/taddyink | all | 2332326521515456967 |  |  | manual | unresolved_search_request | src/all/taddyink/src/eu/kanade/tachiyomi/extension/all/taddyink/TaddyInk.kt:12 |
| src/all/tappytoon | en | 7049142072741547166 |  |  | manual | custom_interceptor_or_protocol | src/all/tappytoon/src/eu/kanade/tachiyomi/extension/all/tappytoon/Tappytoon.kt:14 |
| src/all/tappytoon | fr | 8311223969496865438 |  |  | manual | custom_interceptor_or_protocol | src/all/tappytoon/src/eu/kanade/tachiyomi/extension/all/tappytoon/Tappytoon.kt:14 |
| src/all/tappytoon | de | 8708489334089410870 |  |  | manual | custom_interceptor_or_protocol | src/all/tappytoon/src/eu/kanade/tachiyomi/extension/all/tappytoon/Tappytoon.kt:14 |
| src/all/thehentai | pt-BR | 266404970107401940 |  |  | manual | unresolved_search_request | src/all/thehentai/src/eu/kanade/tachiyomi/extension/all/thehentai/TheHentai.kt:7 |
| src/all/thehentai | en | 6996262189349007954 |  |  | manual | unresolved_search_request | src/all/thehentai/src/eu/kanade/tachiyomi/extension/all/thehentai/TheHentai.kt:7 |
| src/all/thelibraryofohara | id | 4379246890416497052 |  |  | manual | unresolved_search_request | src/all/thelibraryofohara/src/eu/kanade/tachiyomi/extension/all/thelibraryofohara/TheLibraryOfOhara.kt:7 |
| src/all/thelibraryofohara | en | 2727140669803764425 |  |  | manual | unresolved_search_request | src/all/thelibraryofohara/src/eu/kanade/tachiyomi/extension/all/thelibraryofohara/TheLibraryOfOhara.kt:7 |
| src/all/thelibraryofohara | es | 1081764220356482621 |  |  | manual | unresolved_search_request | src/all/thelibraryofohara/src/eu/kanade/tachiyomi/extension/all/thelibraryofohara/TheLibraryOfOhara.kt:7 |
| src/all/thelibraryofohara | it | 282587253597010652 |  |  | manual | unresolved_search_request | src/all/thelibraryofohara/src/eu/kanade/tachiyomi/extension/all/thelibraryofohara/TheLibraryOfOhara.kt:7 |
| src/all/thelibraryofohara | ar | 8205252065972088770 |  |  | manual | unresolved_search_request | src/all/thelibraryofohara/src/eu/kanade/tachiyomi/extension/all/thelibraryofohara/TheLibraryOfOhara.kt:7 |
| src/all/thelibraryofohara | fr | 7219503638837099253 |  |  | manual | unresolved_search_request | src/all/thelibraryofohara/src/eu/kanade/tachiyomi/extension/all/thelibraryofohara/TheLibraryOfOhara.kt:7 |
| src/all/toomics | en | 7004582542854505662 |  |  | manual | unresolved_search_request | src/all/toomics/src/eu/kanade/tachiyomi/extension/all/toomics/ToomicsGlobal.kt:14 |
| src/all/toomics | zh-Hans | 2191753978421234924 |  |  | manual | unresolved_search_request | src/all/toomics/src/eu/kanade/tachiyomi/extension/all/toomics/ToomicsGlobal.kt:14 |
| src/all/toomics | zh-Hant | 371640888113435809 |  |  | manual | unresolved_search_request | src/all/toomics/src/eu/kanade/tachiyomi/extension/all/toomics/ToomicsGlobal.kt:14 |
| src/all/toomics | es-419 | 7362369816539610504 |  |  | manual | unresolved_search_request | src/all/toomics/src/eu/kanade/tachiyomi/extension/all/toomics/ToomicsGlobal.kt:14 |
| src/all/toomics | es | 4863693274136077953 |  |  | manual | unresolved_search_request | src/all/toomics/src/eu/kanade/tachiyomi/extension/all/toomics/ToomicsGlobal.kt:14 |
| src/all/toomics | it | 7652402685655897221 |  |  | manual | unresolved_search_request | src/all/toomics/src/eu/kanade/tachiyomi/extension/all/toomics/ToomicsGlobal.kt:14 |
| src/all/toomics | de | 4230797637510582729 |  |  | manual | unresolved_search_request | src/all/toomics/src/eu/kanade/tachiyomi/extension/all/toomics/ToomicsGlobal.kt:14 |
| src/all/toomics | fr | 2289891939341407590 |  |  | manual | unresolved_search_request | src/all/toomics/src/eu/kanade/tachiyomi/extension/all/toomics/ToomicsGlobal.kt:14 |
| src/all/toomics | pt-BR | 4488498756724948818 |  |  | manual | unresolved_search_request | src/all/toomics/src/eu/kanade/tachiyomi/extension/all/toomics/ToomicsGlobal.kt:14 |
| src/all/toomics | ja | 7668741560632802530 |  |  | manual | unresolved_search_request | src/all/toomics/src/eu/kanade/tachiyomi/extension/all/toomics/ToomicsGlobal.kt:14 |
| src/all/toomics | th | 3677217552690782373 |  |  | manual | unresolved_search_request | src/all/toomics/src/eu/kanade/tachiyomi/extension/all/toomics/ToomicsGlobal.kt:14 |
| src/all/toonlook | all | 5739821732870359662 |  |  | blocked | blocked_bitmap_drm | src/all/toonlook/src/eu/kanade/tachiyomi/extension/all/toonlook/ScrambleInterceptor.kt:6 |
| src/all/toonlook | zh | 5303680762449162883 |  |  | blocked | blocked_bitmap_drm | src/all/toonlook/src/eu/kanade/tachiyomi/extension/all/toonlook/ScrambleInterceptor.kt:6 |
| src/all/toonlook | en | 8320348786843379620 |  |  | blocked | blocked_bitmap_drm | src/all/toonlook/src/eu/kanade/tachiyomi/extension/all/toonlook/ScrambleInterceptor.kt:6 |
| src/all/toonspace | en | 1664744658092918162 |  |  | manual | unresolved_search_request | src/all/toonspace/src/eu/kanade/tachiyomi/extension/all/toonspace/ToonSpace.kt:7 |
| src/all/toonspace | fr | 3722538334199058834 |  |  | manual | unresolved_search_request | src/all/toonspace/src/eu/kanade/tachiyomi/extension/all/toonspace/ToonSpace.kt:7 |
| src/all/toonspace | es | 1549886612483247633 |  |  | manual | unresolved_search_request | src/all/toonspace/src/eu/kanade/tachiyomi/extension/all/toonspace/ToonSpace.kt:7 |
| src/all/toonspace | de | 2376621202371548440 |  |  | manual | unresolved_search_request | src/all/toonspace/src/eu/kanade/tachiyomi/extension/all/toonspace/ToonSpace.kt:7 |
| src/all/toonspace | it | 2322482969267268972 |  |  | manual | unresolved_search_request | src/all/toonspace/src/eu/kanade/tachiyomi/extension/all/toonspace/ToonSpace.kt:7 |
| src/all/toonspace | tr | 252822661917673438 |  |  | manual | unresolved_search_request | src/all/toonspace/src/eu/kanade/tachiyomi/extension/all/toonspace/ToonSpace.kt:7 |
| src/all/toonspace | pt | 1019725162419810738 |  |  | manual | unresolved_search_request | src/all/toonspace/src/eu/kanade/tachiyomi/extension/all/toonspace/ToonSpace.kt:7 |
| src/all/toonspace | ja | 2881599016959747917 |  |  | manual | unresolved_search_request | src/all/toonspace/src/eu/kanade/tachiyomi/extension/all/toonspace/ToonSpace.kt:7 |
| src/all/toonspace | zh | 8326536148744976349 |  |  | manual | unresolved_search_request | src/all/toonspace/src/eu/kanade/tachiyomi/extension/all/toonspace/ToonSpace.kt:7 |
| src/all/toonspace | ko | 1488301455445452024 |  |  | manual | unresolved_search_request | src/all/toonspace/src/eu/kanade/tachiyomi/extension/all/toonspace/ToonSpace.kt:7 |
| src/all/toonspace | ar | 1599588948828389059 |  |  | manual | unresolved_search_request | src/all/toonspace/src/eu/kanade/tachiyomi/extension/all/toonspace/ToonSpace.kt:7 |
| src/all/toonspace | ru | 1621033175199357788 |  |  | manual | unresolved_search_request | src/all/toonspace/src/eu/kanade/tachiyomi/extension/all/toonspace/ToonSpace.kt:7 |
| src/all/toonspace | uk | 7837548554751679394 |  |  | manual | unresolved_search_request | src/all/toonspace/src/eu/kanade/tachiyomi/extension/all/toonspace/ToonSpace.kt:7 |
| src/all/toonsutra | en | 8744370575262715547 |  |  | blocked | blocked_webview | src/all/toonsutra/src/eu/kanade/tachiyomi/extension/all/toonsutra/Toonsutra.kt:333 |
| src/all/toonsutra | hi | 8816744463756298750 |  |  | blocked | blocked_webview | src/all/toonsutra/src/eu/kanade/tachiyomi/extension/all/toonsutra/Toonsutra.kt:333 |
| src/all/toonsutra | ta | 7517155222716094461 |  |  | blocked | blocked_webview | src/all/toonsutra/src/eu/kanade/tachiyomi/extension/all/toonsutra/Toonsutra.kt:333 |
| src/all/toonsutra | te | 144029926526451672 |  |  | blocked | blocked_webview | src/all/toonsutra/src/eu/kanade/tachiyomi/extension/all/toonsutra/Toonsutra.kt:333 |
| src/all/toonsutra | kn | 6572594807693685551 |  |  | blocked | blocked_webview | src/all/toonsutra/src/eu/kanade/tachiyomi/extension/all/toonsutra/Toonsutra.kt:333 |
| src/all/toonsutra | ml | 581616612619236990 |  |  | blocked | blocked_webview | src/all/toonsutra/src/eu/kanade/tachiyomi/extension/all/toonsutra/Toonsutra.kt:333 |
| src/all/toonsutra | mr | 8361191131163912507 |  |  | blocked | blocked_webview | src/all/toonsutra/src/eu/kanade/tachiyomi/extension/all/toonsutra/Toonsutra.kt:333 |
| src/all/toonsutra | gu | 4161768495874660292 |  |  | blocked | blocked_webview | src/all/toonsutra/src/eu/kanade/tachiyomi/extension/all/toonsutra/Toonsutra.kt:333 |
| src/all/toonsutra | bn | 4123051650560352884 |  |  | blocked | blocked_webview | src/all/toonsutra/src/eu/kanade/tachiyomi/extension/all/toonsutra/Toonsutra.kt:333 |
| src/all/toonsutra | id | 3870353767862949183 |  |  | blocked | blocked_webview | src/all/toonsutra/src/eu/kanade/tachiyomi/extension/all/toonsutra/Toonsutra.kt:333 |
| src/all/toonsutra | es | 4874013473487383838 |  |  | blocked | blocked_webview | src/all/toonsutra/src/eu/kanade/tachiyomi/extension/all/toonsutra/Toonsutra.kt:333 |
| src/all/toonsutra | pt | 5031886295571815977 |  |  | blocked | blocked_webview | src/all/toonsutra/src/eu/kanade/tachiyomi/extension/all/toonsutra/Toonsutra.kt:333 |
| src/all/twicomi | all | 4589056979500242728 |  |  | manual | unresolved_json_mapping | src/all/twicomi/src/eu/kanade/tachiyomi/extension/all/twicomi/Twicomi.kt:8 |
| src/all/v2ph | all | 4511819378822109646 |  |  | manual | unresolved_selectors | src/all/v2ph/src/eu/kanade/tachiyomi/extension/all/v2ph/V2ph.kt:8 |
| src/all/vinnieVeritas | en | 9005452006043030878 |  |  | manual | unresolved_search_request | src/all/vinnieVeritas/src/eu/kanade/tachiyomi/extension/all/vinnieVeritas/VinnieVeritas.kt:7 |
| src/all/vinnieVeritas | es | 2264075849201286666 |  |  | manual | unresolved_search_request | src/all/vinnieVeritas/src/eu/kanade/tachiyomi/extension/all/vinnieVeritas/VinnieVeritas.kt:7 |
| src/all/webcomics | en | 5830834696627804450 |  |  | manual | unresolved_search_request | src/all/webcomics/src/eu/kanade/tachiyomi/extension/all/webcomics/Webcomics.kt:10 |
| src/all/webcomics | fr | 5885774493166465039 |  |  | manual | unresolved_search_request | src/all/webcomics/src/eu/kanade/tachiyomi/extension/all/webcomics/Webcomics.kt:10 |
| src/all/webcomics | pt | 3396104446323720599 |  |  | manual | unresolved_search_request | src/all/webcomics/src/eu/kanade/tachiyomi/extension/all/webcomics/Webcomics.kt:10 |
| src/all/webcomics | es | 8965174723997547979 |  |  | manual | unresolved_search_request | src/all/webcomics/src/eu/kanade/tachiyomi/extension/all/webcomics/Webcomics.kt:10 |
| src/all/webcomics | id | 1203016038113719139 |  |  | manual | unresolved_search_request | src/all/webcomics/src/eu/kanade/tachiyomi/extension/all/webcomics/Webcomics.kt:10 |
| src/all/webtoons | en | 2522335540328470744 |  |  | manual | custom_interceptor_or_protocol | src/all/webtoons/src/eu/kanade/tachiyomi/extension/all/webtoons/Webtoons.kt:18 |
| src/all/webtoons | id | 8749627068478740298 |  |  | manual | custom_interceptor_or_protocol | src/all/webtoons/src/eu/kanade/tachiyomi/extension/all/webtoons/Webtoons.kt:18 |
| src/all/webtoons | th | 3330861233813615504 |  |  | manual | custom_interceptor_or_protocol | src/all/webtoons/src/eu/kanade/tachiyomi/extension/all/webtoons/Webtoons.kt:18 |
| src/all/webtoons | es | 8664735734660636295 |  |  | manual | custom_interceptor_or_protocol | src/all/webtoons/src/eu/kanade/tachiyomi/extension/all/webtoons/Webtoons.kt:18 |
| src/all/webtoons | fr | 8251758253314457060 |  |  | manual | custom_interceptor_or_protocol | src/all/webtoons/src/eu/kanade/tachiyomi/extension/all/webtoons/Webtoons.kt:18 |
| src/all/webtoons | zh-Hant | 2959982438613576472 |  |  | manual | custom_interceptor_or_protocol | src/all/webtoons/src/eu/kanade/tachiyomi/extension/all/webtoons/Webtoons.kt:18 |
| src/all/webtoons | de | 1486822823904297379 |  |  | manual | custom_interceptor_or_protocol | src/all/webtoons/src/eu/kanade/tachiyomi/extension/all/webtoons/Webtoons.kt:18 |
| src/all/wporncomics | en | 2555495058304439161 |  |  | manual | unresolved_search_request | src/all/wporncomics/src/eu/kanade/tachiyomi/extension/all/wporncomics/WPornComics.kt:8 |
| src/all/wporncomics | es | 3661918030267653994 |  |  | manual | unresolved_search_request | src/all/wporncomics/src/eu/kanade/tachiyomi/extension/all/wporncomics/WPornComics.kt:8 |
| src/all/wporncomics | de | 1810187643746473865 |  |  | manual | unresolved_search_request | src/all/wporncomics/src/eu/kanade/tachiyomi/extension/all/wporncomics/WPornComics.kt:8 |
| src/all/wporncomics | pt-BR | 3749483823976324570 |  |  | manual | unresolved_search_request | src/all/wporncomics/src/eu/kanade/tachiyomi/extension/all/wporncomics/WPornComics.kt:8 |
| src/all/xarthunter | all | 7425515716363969566 | masonry | multisrc | passed |  | src/all/xarthunter |
| src/all/xasiatalbums | all | 7187893778775685546 |  |  | manual | unresolved_search_request | src/all/xasiatalbums/src/eu/kanade/tachiyomi/extension/all/xasiatalbums/XAsiatAlbums.kt:8 |
| src/all/xcomic | all | 7503768123990313103 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | en | 1951931397842101209 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | fr | 2216072015554312879 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | es | 572420542053895720 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | es-419 | 6439485858797526203 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | pt | 8533093209370387548 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | pt-BR | 1660243857802336382 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | ja | 8216866031691391623 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | ko | 6880113725177268823 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | zh | 2745995474917358674 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | zh-Hant | 7613068814739763778 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | ru | 6988172276198305441 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | id | 3342417417593468107 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | af | 5728564989597951801 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | sq | 5553485924656356372 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | ar | 1056878809650357054 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | az | 5327289751828743191 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | be | 7523608306021299096 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | bn | 6254472971589097316 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | bg | 2273537187174793317 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | my | 4724913414181893079 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | km | 7688084400938949137 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | ca | 1397059280149027571 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | ceb | 6682070255174061291 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | hr | 2613927518629217319 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | cs | 4176156175816655300 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | cv | 7194363928743278896 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | da | 4542123677259112068 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | nl | 5159790660090858526 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | et | 4237179401763840936 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | eo | 2125420972287630427 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | eu | 8171598833682246858 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | fil | 5444937582138684030 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | fi | 4278174372753762939 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | ka | 1259989312146662534 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | de | 780073044470059268 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | el | 2610384477305802087 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | gu | 1260385570722906246 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | he | 1981608347047307401 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | hi | 3943603818795183482 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | hu | 1768336766100079834 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | is | 8671928911161063890 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | ga | 6247109808466815737 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | gl | 39492592969752036 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | it | 7006606499227655211 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | jv | 9103598443106676547 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | kk | 5662825458844463537 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | la | 5513250945759736859 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | lv | 5873548813612603937 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | lt | 7669766997961625074 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | ms | 7225841250679865793 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | ml | 9161882230332210842 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | mr | 8815142912334455952 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | mo | 2785458817444909955 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | mn | 2969083037541457169 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | ne | 7708594112065781714 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | no | 2990284342797257304 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | fa | 771703135489548626 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | pl | 847318645250524482 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | ro | 4676314052275465233 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | sr | 3866187795273682124 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | sh | 2763632522440069842 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | ss | 2334798442696489929 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | si | 837476130197093292 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | sk | 2930316817181494078 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | sl | 340134905673471737 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | sv | 5793474496376459492 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | ta | 5554000687864573164 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | te | 3308329928237254709 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | th | 6507587179337765602 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | tr | 6593451456647607548 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | uk | 2213301583269440589 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | ur | 1367173742044652281 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | uz | 2649592580793982649 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | vi | 4245057044546585936 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | zu | 7623598553676151454 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xcomic | other | 2042352429095291511 |  |  | manual | custom_interceptor_or_protocol | src/all/xcomic/src/eu/kanade/tachiyomi/extension/all/xcomic/XCOMIC.kt:16 |
| src/all/xiutaku | all | 6520733892888572506 |  |  | manual | unresolved_selectors | src/all/xiutaku/src/eu/kanade/tachiyomi/extension/all/xiutaku/Xiutaku.kt:8 |
| src/all/xkcd | en | 1538249443376436084 |  |  | manual | custom_interceptor_or_protocol | src/all/xkcd/src/eu/kanade/tachiyomi/extension/all/xkcd/Xkcd.kt:13 |
| src/all/xkcd | es | 6901469937775055420 |  |  | manual | custom_interceptor_or_protocol | src/all/xkcd/src/eu/kanade/tachiyomi/extension/all/xkcd/Xkcd.kt:13 |
| src/all/xkcd | zh | 8162821425156695837 |  |  | manual | custom_interceptor_or_protocol | src/all/xkcd/src/eu/kanade/tachiyomi/extension/all/xkcd/Xkcd.kt:13 |
| src/all/xkcd | fr | 987306860406766740 |  |  | manual | custom_interceptor_or_protocol | src/all/xkcd/src/eu/kanade/tachiyomi/extension/all/xkcd/Xkcd.kt:13 |
| src/all/xkcd | ru | 3742763978853704441 |  |  | manual | custom_interceptor_or_protocol | src/all/xkcd/src/eu/kanade/tachiyomi/extension/all/xkcd/Xkcd.kt:13 |
| src/all/yabai | all | 1928970119194827182 |  |  | blocked | blocked_antibot_pow | src/all/yabai/src/eu/kanade/tachiyomi/extension/all/yabai/DDosGuardInterceptor.kt:14 |
| src/all/yaoihavenreborn | all | 538861751925275125 |  |  | manual | unresolved_search_request | src/all/yaoihavenreborn/src/eu/kanade/tachiyomi/extension/all/yaoihavenreborn/YaoiHavenReborn.kt:7 |
| src/all/yaoimangaonline | all | 7988826691692266469 |  |  | manual | unresolved_search_request | src/all/yaoimangaonline/src/eu/kanade/tachiyomi/extension/all/yaoimangaonline/YaoiMangaOnline.kt:7 |
| src/all/yaoimangaonline | en | 9170758785588278310 |  |  | manual | unresolved_search_request | src/all/yaoimangaonline/src/eu/kanade/tachiyomi/extension/all/yaoimangaonline/YaoiMangaOnline.kt:7 |
| src/all/yaoimangaonline | ja | 538554294784343580 |  |  | manual | unresolved_search_request | src/all/yaoimangaonline/src/eu/kanade/tachiyomi/extension/all/yaoimangaonline/YaoiMangaOnline.kt:7 |
| src/all/yaoimangaonline | zh | 5333366346732866061 |  |  | manual | unresolved_search_request | src/all/yaoimangaonline/src/eu/kanade/tachiyomi/extension/all/yaoimangaonline/YaoiMangaOnline.kt:7 |
| src/all/yaoimangaonline | ko | 5411991591973083095 |  |  | manual | unresolved_search_request | src/all/yaoimangaonline/src/eu/kanade/tachiyomi/extension/all/yaoimangaonline/YaoiMangaOnline.kt:7 |
| src/all/yaoimangaonline | es | 6023955409820928295 |  |  | manual | unresolved_search_request | src/all/yaoimangaonline/src/eu/kanade/tachiyomi/extension/all/yaoimangaonline/YaoiMangaOnline.kt:7 |
| src/all/yaoime | en | 3681435886557602253 |  |  | blocked | blocked_signed_reader | src/all/yaoime/src/eu/kanade/tachiyomi/extension/all/yaoime/YaoiMe.kt:194 |
| src/all/yaoime | ja | 684979558971387583 |  |  | blocked | blocked_signed_reader | src/all/yaoime/src/eu/kanade/tachiyomi/extension/all/yaoime/YaoiMe.kt:194 |
| src/all/yaoime | zh | 5795748004620209296 |  |  | blocked | blocked_signed_reader | src/all/yaoime/src/eu/kanade/tachiyomi/extension/all/yaoime/YaoiMe.kt:194 |
| src/all/yaoime | vi | 7019584478930992166 |  |  | blocked | blocked_signed_reader | src/all/yaoime/src/eu/kanade/tachiyomi/extension/all/yaoime/YaoiMe.kt:194 |
| src/all/yaoime | id | 7082138383955241331 |  |  | blocked | blocked_signed_reader | src/all/yaoime/src/eu/kanade/tachiyomi/extension/all/yaoime/YaoiMe.kt:194 |
| src/all/yaoime | es | 8120530126288646203 |  |  | blocked | blocked_signed_reader | src/all/yaoime/src/eu/kanade/tachiyomi/extension/all/yaoime/YaoiMe.kt:194 |
| src/all/yaoime | ko | 4814355377128062865 |  |  | blocked | blocked_signed_reader | src/all/yaoime/src/eu/kanade/tachiyomi/extension/all/yaoime/YaoiMe.kt:194 |
| src/all/yaoime | pl | 7744489183918674408 |  |  | blocked | blocked_signed_reader | src/all/yaoime/src/eu/kanade/tachiyomi/extension/all/yaoime/YaoiMe.kt:194 |
| src/all/yaoime | tr | 2452661550434610263 |  |  | blocked | blocked_signed_reader | src/all/yaoime/src/eu/kanade/tachiyomi/extension/all/yaoime/YaoiMe.kt:194 |
| src/all/yaoime | fr | 9187201611611882471 |  |  | blocked | blocked_signed_reader | src/all/yaoime/src/eu/kanade/tachiyomi/extension/all/yaoime/YaoiMe.kt:194 |
| src/all/yaoime | it | 3771454461235531869 |  |  | blocked | blocked_signed_reader | src/all/yaoime/src/eu/kanade/tachiyomi/extension/all/yaoime/YaoiMe.kt:194 |
| src/all/yaoime | ru | 7848768801791608136 |  |  | blocked | blocked_signed_reader | src/all/yaoime/src/eu/kanade/tachiyomi/extension/all/yaoime/YaoiMe.kt:194 |
| src/all/yaoime | pt | 232952896490317872 |  |  | blocked | blocked_signed_reader | src/all/yaoime/src/eu/kanade/tachiyomi/extension/all/yaoime/YaoiMe.kt:194 |
| src/all/yaoime | hu | 7877477352716506018 |  |  | blocked | blocked_signed_reader | src/all/yaoime/src/eu/kanade/tachiyomi/extension/all/yaoime/YaoiMe.kt:194 |
| src/all/yaoime | uk | 897292737452472946 |  |  | blocked | blocked_signed_reader | src/all/yaoime/src/eu/kanade/tachiyomi/extension/all/yaoime/YaoiMe.kt:194 |
| src/all/yaoime | cs | 440596664459681045 |  |  | blocked | blocked_signed_reader | src/all/yaoime/src/eu/kanade/tachiyomi/extension/all/yaoime/YaoiMe.kt:194 |
| src/all/yaoime | th | 3655991679509066856 |  |  | blocked | blocked_signed_reader | src/all/yaoime/src/eu/kanade/tachiyomi/extension/all/yaoime/YaoiMe.kt:194 |
| src/all/yaoime | ar | 4095510774501140142 |  |  | blocked | blocked_signed_reader | src/all/yaoime/src/eu/kanade/tachiyomi/extension/all/yaoime/YaoiMe.kt:194 |
| src/all/yaoime | es-419 | 5641437402179331405 |  |  | blocked | blocked_signed_reader | src/all/yaoime/src/eu/kanade/tachiyomi/extension/all/yaoime/YaoiMe.kt:194 |
| src/all/yaoime | mn | 418222621742506139 |  |  | blocked | blocked_signed_reader | src/all/yaoime/src/eu/kanade/tachiyomi/extension/all/yaoime/YaoiMe.kt:194 |
| src/all/yaoime | de | 2168411991469853368 |  |  | blocked | blocked_signed_reader | src/all/yaoime/src/eu/kanade/tachiyomi/extension/all/yaoime/YaoiMe.kt:194 |
| src/all/yaoime | fa | 2307425329251826653 |  |  | blocked | blocked_signed_reader | src/all/yaoime/src/eu/kanade/tachiyomi/extension/all/yaoime/YaoiMe.kt:194 |
| src/all/yaoime | pt-BR | 539129098615592048 |  |  | blocked | blocked_signed_reader | src/all/yaoime/src/eu/kanade/tachiyomi/extension/all/yaoime/YaoiMe.kt:194 |
| src/all/yellownote | zh-Hans | 170542391855030753 |  |  | manual | custom_interceptor_or_protocol | src/all/yellownote/src/eu/kanade/tachiyomi/extension/all/yellownote/YellowNote.kt:13 |
| src/all/yellownote | zh-Hant | 4899554363948814001 |  |  | manual | custom_interceptor_or_protocol | src/all/yellownote/src/eu/kanade/tachiyomi/extension/all/yellownote/YellowNote.kt:13 |
| src/all/yellownote | en | 6844007153169388830 |  |  | manual | custom_interceptor_or_protocol | src/all/yellownote/src/eu/kanade/tachiyomi/extension/all/yellownote/YellowNote.kt:13 |
| src/all/yellownote | es | 385228898502560286 |  |  | manual | custom_interceptor_or_protocol | src/all/yellownote/src/eu/kanade/tachiyomi/extension/all/yellownote/YellowNote.kt:13 |
| src/all/yellownote | ko | 7263133157381353850 |  |  | manual | custom_interceptor_or_protocol | src/all/yellownote/src/eu/kanade/tachiyomi/extension/all/yellownote/YellowNote.kt:13 |
| src/all/yespornpics | all | 7565626369772015997 |  |  | manual | unresolved_search_request | src/all/yespornpics/src/eu/kanade/tachiyomi/extension/all/yespornpics/YesPornPics.kt:7 |
| src/all/yskcomics | ar | 9170389107417152397 |  |  | manual | unresolved_json_mapping | src/all/yskcomics/src/eu/kanade/tachiyomi/extension/all/yskcomics/YSKComics.kt:7 |
| src/all/yskcomics | en | 177448809266948921 |  |  | manual | unresolved_json_mapping | src/all/yskcomics/src/eu/kanade/tachiyomi/extension/all/yskcomics/YSKComics.kt:7 |
| src/all/zazhimi | all | 6466445276541048432 |  |  | manual | unresolved_search_request | src/all/zazhimi/src/eu/kanade/tachiyomi/extension/all/zazhimi/Zazhimi.kt:8 |
| src/all/zealplane | all | 1110833543886426521 |  |  | manual | unresolved_search_request | src/all/zealplane/src/eu/kanade/tachiyomi/extension/all/zealplane/ZealPlane.kt:7 |
| src/ar/alkhariqun | ar | 7404661068058856786 |  |  | manual | unresolved_selectors | src/ar/alkhariqun/src/eu/kanade/tachiyomi/extension/ar/alkhariqun/Alkhariqun.kt:8 |
| src/ar/anyonemanga | ar | 2056490261402651047 | madara | multisrc | passed |  | src/ar/anyonemanga |
| src/ar/arabmanhwa | ar | 5823096631874106406 |  | transpiled | passed |  | src/ar/arabmanhwa |
| src/ar/arabshentai | ar | 3472625749271868375 |  |  | manual | unresolved_selectors | src/ar/arabshentai/src/eu/kanade/tachiyomi/extension/ar/arabshentai/ArabsHentai.kt:9 |
| src/ar/arabtaku | ar | 9180348693074415031 | mangathemesia | multisrc | passed |  | src/ar/arabtaku |
| src/ar/arabtoons | ar | 2424761902286195560 |  |  | manual | unresolved_search_request | src/ar/arabtoons/src/eu/kanade/tachiyomi/extension/ar/arabtoons/ArabToons.kt:7 |
| src/ar/arbxcomix | ar | 6405758918736185117 | madara | multisrc | passed |  | src/ar/arbxcomix |
| src/ar/areamanga | ar | 8112280317896333809 | mangathemesia |  | manual | custom_kotlin_override | src/ar/areamanga/src/eu/kanade/tachiyomi/extension/ar/areamanga/AreaManga.kt:45 |
| src/ar/arhentai | ar | 7652862112029693411 | madara | multisrc | passed |  | src/ar/arhentai |
| src/ar/ariatoon | ar | 8156789703798131884 |  |  | manual | unresolved_json_mapping | src/ar/ariatoon/src/eu/kanade/tachiyomi/extension/ar/ariatoon/AriaToon.kt:7 |
| src/ar/azora | ar | 2482399499047903203 | iken |  | manual | unsupported_theme | src/ar/azora/build.gradle.kts:11 |
| src/ar/comicsgate | ar | 8305275160230214656 |  |  | manual | unresolved_search_request | src/ar/comicsgate/src/eu/kanade/tachiyomi/extension/ar/comicsgate/ComicsGate.kt:7 |
| src/ar/comicverse | ar | 7487319247633385575 | zeistmanga | multisrc | passed |  | src/ar/comicverse |
| src/ar/despairmanga | ar | 886527590434722171 |  |  | manual | custom_interceptor_or_protocol | src/ar/despairmanga/src/eu/kanade/tachiyomi/extension/ar/despairmanga/DespairManga.kt:7 |
| src/ar/detectiveconanar | ar | 5702082694566979718 | madara | multisrc | passed |  | src/ar/detectiveconanar |
| src/ar/dilar | ar | 7634600808243438399 |  |  | manual | unsupported_crypto_flow | src/ar/dilar/src/eu/kanade/tachiyomi/extension/ar/dilar/Dilar.kt:9 |
| src/ar/duskoryvile | ar | 4544396460505163576 |  |  | manual | custom_interceptor_or_protocol | src/ar/duskoryvile/src/eu/kanade/tachiyomi/extension/ar/duskoryvile/Duskoryvile.kt:10 |
| src/ar/empirewebtoon | ar | 2655166136445570124 | madara | multisrc | passed |  | src/ar/empirewebtoon |
| src/ar/eshadow | ar | 8617573161604126293 |  |  | manual | unresolved_search_request | src/ar/eshadow/src/eu/kanade/tachiyomi/extension/ar/eshadow/Eshadow.kt:7 |
| src/ar/goonscans | ar | 2899371341317171497 | mangathemesia |  | manual | custom_kotlin_override | src/ar/goonscans/src/eu/kanade/tachiyomi/extension/ar/goonscans/GoonScans.kt:45 |
| src/ar/hentailek | ar | 1258840903039841012 |  |  | manual | unresolved_search_request | src/ar/hentailek/src/eu/kanade/tachiyomi/extension/ar/hentailek/HentaiLek.kt:7 |
| src/ar/hentaislayer | ar | 1383489648660567366 | fuzzydoodle |  | manual | unsupported_theme | src/ar/hentaislayer/build.gradle.kts:11 |
| src/ar/hijala | ar | 917436262447415426 | mangathemesia |  | blocked | native_bitmap_descramble | src/ar/hijala/src/eu/kanade/tachiyomi/extension/ar/hijala/Hijala.kt:3 |
| src/ar/hizomanga | ar | 4177563748162518441 | madara | multisrc | passed |  | src/ar/hizomanga |
| src/ar/kawiimanga | ar | 5037404094705788694 |  |  | manual | unsupported_crypto_flow | src/ar/kawiimanga/src/eu/kanade/tachiyomi/extension/ar/kawiimanga/KawiiManga.kt:8 |
| src/ar/lavascans | ar | 3209001028102012989 | mangathemesia | multisrc | passed |  | src/ar/lavascans |
| src/ar/lonertranslations | ar | 323105186892383931 | zeistmanga | multisrc | passed |  | src/ar/lonertranslations |
| src/ar/manga3asq | ar | 1073624495230267708 | madara | multisrc | passed |  | src/ar/manga3asq |
| src/ar/mangaailand | ar | 7109397520501699498 | zeistmanga | multisrc | passed |  | src/ar/mangaailand |
| src/ar/mangaar | ar | 262751737011215494 |  |  | manual | unresolved_search_request | src/ar/mangaar/src/eu/kanade/tachiyomi/extension/ar/mangaar/MangaAR.kt:7 |
| src/ar/mangabab | ar | 6899943547168982381 |  | transpiled | passed |  | src/ar/mangabab |
| src/ar/mangacloud | ar | 1630897072449336068 |  |  | manual | custom_interceptor_or_protocol | src/ar/mangacloud/src/eu/kanade/tachiyomi/extension/ar/mangacloud/MangaCloud.kt:6 |
| src/ar/mangadar | ar | 3975276517041363504 |  |  | manual | unresolved_selectors | src/ar/mangadar/src/eu/kanade/tachiyomi/extension/ar/mangadar/MangaDar.kt:8 |
| src/ar/mangahub | ar | 1214953877894211809 | madara | multisrc | passed |  | src/ar/mangahub |
| src/ar/mangalek | ar | 918460697583900080 | madara | multisrc | passed |  | src/ar/mangalek |
| src/ar/mangalink | ar | 3568795724496898351 | madara | multisrc | passed |  | src/ar/mangalink |
| src/ar/mangalionz | ar | 2589550143244611118 | madara | multisrc | passed |  | src/ar/mangalionz |
| src/ar/mangaorigin | ar | 4359631801518093704 |  |  | manual | unresolved_search_request | src/ar/mangaorigin/src/eu/kanade/tachiyomi/extension/ar/mangaorigin/MangaOrigin.kt:8 |
| src/ar/mangaspark | ar | 2436176998646301840 | madara | multisrc | passed |  | src/ar/mangaspark |
| src/ar/mangastarz | ar | 6058166507489091982 | madara | multisrc | passed |  | src/ar/mangastarz |
| src/ar/mangaswat | ar | 7657007209499352344 |  |  | manual | unresolved_search_request | src/ar/mangaswat/src/eu/kanade/tachiyomi/extension/ar/mangaswat/MangaSwat.kt:8 |
| src/ar/mangatales | ar | 5218550345649535189 |  |  | manual | unsupported_crypto_flow | src/ar/mangatales/src/eu/kanade/tachiyomi/extension/ar/mangatales/MangaTales.kt:9 |
| src/ar/mangatek | ar | 1011491016492324749 |  |  | blocked | blocked_dynamic_js | src/ar/mangatek/src/eu/kanade/tachiyomi/extension/ar/mangatek/BundleSeeds.kt:71 |
| src/ar/mangatik | ar | 7080835850401649994 |  | transpiled | passed |  | src/ar/mangatik |
| src/ar/mangatime | ar | 215553151312092548 |  |  | manual | unresolved_search_request | src/ar/mangatime/src/eu/kanade/tachiyomi/extension/ar/mangatime/MangaTime.kt:8 |
| src/ar/mangatuk | ar | 6924751245735287034 |  |  | manual | unresolved_search_request | src/ar/mangatuk/src/eu/kanade/tachiyomi/extension/ar/mangatuk/MangaTuk.kt:8 |
| src/ar/manhatok | ar | 743599002989616408 | zeistmanga | multisrc | passed |  | src/ar/manhatok |
| src/ar/murim | ar | 4966914277555229831 | zeistmanga | multisrc | passed |  | src/ar/murim |
| src/ar/nijitranslations | ar | 2102294221965772686 | madara | multisrc | passed |  | src/ar/nijitranslations |
| src/ar/oduto | ar | 1862668423724227387 |  |  | manual | unresolved_search_request | src/ar/oduto/src/eu/kanade/tachiyomi/extension/ar/oduto/Oduto.kt:7 |
| src/ar/onma | ar | 335499577904379512 | mmrcms | multisrc | passed |  | src/ar/onma |
| src/ar/paradisebl | ar | 4957859168133378262 | madara | multisrc | passed |  | src/ar/paradisebl |
| src/ar/peachbl | ar | 1091157818486681267 |  |  | manual | unresolved_search_request | src/ar/peachbl/src/eu/kanade/tachiyomi/extension/ar/peachbl/PeachBL.kt:9 |
| src/ar/procomic | ar | 8891921907305143070 |  |  | blocked | blocked_bitmap_drm | src/ar/procomic/src/eu/kanade/tachiyomi/extension/ar/procomic/Procomic.kt:17 |
| src/ar/reuomanga | ar | 1743225368606160379 | zeistmanga | multisrc | passed |  | src/ar/reuomanga |
| src/ar/rocksmanga | ar | 3301038340499911137 |  |  | manual | unresolved_search_request | src/ar/rocksmanga/src/eu/kanade/tachiyomi/extension/ar/rocksmanga/RocksManga.kt:8 |
| src/ar/stellarsaber | ar | 2142158598125421915 |  |  | blocked | blocked_image_crypto | src/ar/stellarsaber/src/eu/kanade/tachiyomi/extension/ar/stellarsaber/StellarSaber.kt:16 |
| src/ar/teamx | ar | 4110737012647435874 |  |  | manual | custom_page_logic | src/ar/teamx/src/eu/kanade/tachiyomi/extension/ar/teamx/TeamX.kt:9 |
| src/ar/xsanomanga | ar | 6170348197605244575 | zeistmanga | multisrc | passed |  | src/ar/xsanomanga |
| src/ar/yokai | ar | 4337506350787725909 | zeistmanga | multisrc | passed |  | src/ar/yokai |
| src/ar/yonabar | ar | 8019959770180418614 | madara |  | manual | custom_kotlin_override | src/ar/yonabar/src/eu/kanade/tachiyomi/extension/ar/yonabar/YonaBar.kt:17 |
| src/ar/yurimoonsub | ar | 7833471811016150678 | zeistmanga | multisrc | passed |  | src/ar/yurimoonsub |
| src/bg/utsukushii | bg | 4406556873729219957 | mmrcms | multisrc | passed |  | src/bg/utsukushii |
| src/bn/banglamanga | bn | 2833015868140999166 |  |  | manual | custom_interceptor_or_protocol | src/bn/banglamanga/src/eu/kanade/tachiyomi/extension/bn/banglamanga/BanglaManga.kt:9 |
| src/ca/fansubscat | ca | 3974404971892520732 | fansubscat | multisrc | passed |  | src/ca/fansubscat |
| src/ca/fansubscathentai | ca | 7575385310756416449 | fansubscat | multisrc | passed |  | src/ca/fansubscathentai |
| src/cs/evilproduction | cs | 1108925046016173676 | mangathemesia | multisrc | passed |  | src/cs/evilproduction |
| src/cs/mangaboomers | cs | 6514091602606681124 |  |  | manual | unresolved_search_request | src/cs/mangaboomers/src/eu/kanade/tachiyomi/extension/cs/mangaboomers/MangaBoomers.kt:9 |
| src/de/mangatube | de | 6851437974515624757 |  |  | manual | custom_interceptor_or_protocol | src/de/mangatube/src/eu/kanade/tachiyomi/extension/de/mangatube/ChallengeInterceptor.kt:11 |
| src/de/onepiecetube | de | 6778522848114647271 |  |  | manual | unresolved_search_request | src/de/onepiecetube/src/eu/kanade/tachiyomi/extension/de/onepiecetube/OnePieceTube.kt:7 |
| src/en/aethonwebcomics | en | 5210693156893032326 |  |  | manual | unresolved_search_request | src/en/aethonwebcomics/src/eu/kanade/tachiyomi/extension/en/aethonwebcomics/AethonWebcomics.kt:11 |
| src/en/akazascans | en | 8513894820944573933 | mangathemesia | multisrc | passed |  | src/en/akazascans |
| src/en/allanime | en | 4709139914729853090 |  |  | manual | unsupported_crypto_flow | src/en/allanime/src/eu/kanade/tachiyomi/extension/en/allanime/AllManga.kt:13 |
| src/en/allporncomic | en | 8547397037512613554 | madara |  | manual | custom_kotlin_override | src/en/allporncomic/src/eu/kanade/tachiyomi/extension/en/allporncomic/AllPornComic.kt:32 |
| src/en/allporncomicio | en | 6660493687892371703 | madara | multisrc | passed |  | src/en/allporncomicio |
| src/en/alphamanga | en | 370653027333714265 |  |  | blocked | native_bitmap_descramble | src/en/alphamanga/src/eu/kanade/tachiyomi/extension/en/alphamanga/ImageInterceptor.kt:3 |
| src/en/apcomics | en | 7848750588298461115 | madara | multisrc | passed |  | src/en/apcomics |
| src/en/aquamanga | en | 626267698662819838 | madara |  | manual | custom_kotlin_override | src/en/aquamanga/src/eu/kanade/tachiyomi/extension/en/aquamanga/AquaManga.kt:53 |
| src/en/arcrelight | en | 6809555026902049727 | mangadventure | multisrc | passed |  | src/en/arcrelight |
| src/en/arenascans | en | 8861274191478178487 | mangathemesia | multisrc | passed |  | src/en/arenascans |
| src/en/arknightscomics | en | 5973713386239249589 |  |  | manual | unresolved_search_request | src/en/arknightscomics/src/eu/kanade/tachiyomi/extension/en/arknightscomics/ArknightsComics.kt:7 |
| src/en/artlapsa | en | 734404203508686053 | keyoapp | multisrc | passed |  | src/en/artlapsa |
| src/en/arvenscansnet | en | 640484333556017983 |  |  | manual | unresolved_search_request | src/en/arvenscansnet/src/eu/kanade/tachiyomi/extension/en/arvenscansnet/ArvenScans.kt:12 |
| src/en/asmotoon | en | 2076371496779298312 | keyoapp | multisrc | passed |  | src/en/asmotoon |
| src/en/assortedscans | en | 8088090686762347480 | mangadventure | multisrc | passed |  | src/en/assortedscans |
| src/en/asterscans | en | 1931493862544259486 | mangathemesia | multisrc | passed |  | src/en/asterscans |
| src/en/asurascans | en | 6247824327199706550 |  |  | blocked | native_bitmap_descramble | src/en/asurascans/src/eu/kanade/tachiyomi/extension/en/asurascans/AsuraScans.kt:4 |
| src/en/asuratoons | en | 1355417827809951744 |  |  | manual | unresolved_selectors | src/en/asuratoons/src/eu/kanade/tachiyomi/extension/en/asuratoons/Asuratoons.kt:7 |
| src/en/athreascans | en | 427734044452073936 | mangathemesia | multisrc | passed |  | src/en/athreascans |
| src/en/atsumaru | en | 2327480808438768017 |  |  | manual | unresolved_search_request | src/en/atsumaru/src/eu/kanade/tachiyomi/extension/en/atsumaru/Atsumaru.kt:16 |
| src/en/aurora | en | 9148518200946142514 |  |  | manual | unresolved_search_request | src/en/aurora/src/eu/kanade/tachiyomi/extension/en/aurora/Aurora.kt:7 |
| src/en/babesource | en | 1392050123569941796 |  |  | manual | custom_interceptor_or_protocol | src/en/babesource/src/eu/kanade/tachiyomi/extension/en/babesource/BabeSource.kt:10 |
| src/en/babesrater | en | 3304965214527977054 |  |  | manual | unresolved_search_request | src/en/babesrater/src/eu/kanade/tachiyomi/extension/en/babesrater/BabesRater.kt:9 |
| src/en/baetoon | en | 6907136690809864188 |  |  | manual | unresolved_search_request | src/en/baetoon/src/eu/kanade/tachiyomi/extension/en/baetoon/Baetoon.kt:12 |
| src/en/bakaloli | en | 7462325147698255725 |  |  | manual | unresolved_search_request | src/en/bakaloli/src/eu/kanade/tachiyomi/extension/en/bakaloli/Bakaloli.kt:7 |
| src/en/bakkin | en | 2005076600562293471 | bakkin | multisrc | passed |  | src/en/bakkin |
| src/en/bakkinselfhosted | en | 6251873330157357206 | bakkin | multisrc | passed |  | src/en/bakkinselfhosted |
| src/en/batcave | en | 7422099479605463706 |  |  | blocked | blocked_webview | src/en/batcave/src/eu/kanade/tachiyomi/extension/en/batcave/DleGuardResolver.kt:51 |
| src/en/battleinfivesecondsaftermeeting | en | 2529980242070778875 | madara |  | manual | custom_kotlin_override | src/en/battleinfivesecondsaftermeeting/src/eu/kanade/tachiyomi/extension/en/battleinfivesecondsaftermeeting/BattleInFiveSecondsAfterMeeting.kt:23 |
| src/en/bbato | en | 1678128543826757763 |  |  | manual | unresolved_selectors | src/en/bbato/src/eu/kanade/tachiyomi/extension/en/bbato/Bbato.kt:8 |
| src/en/bookwalker | en | 2744810059574599668 |  |  | manual | custom_interceptor_or_protocol | src/en/bookwalker/src/eu/kanade/tachiyomi/extension/en/bookwalker/BookWalker.kt:15 |
| src/en/boratscans | en | 7909401032149692930 | madara | multisrc | passed |  | src/en/boratscans |
| src/en/brainrotcomics | en | 7621724834621233483 | madara | multisrc | passed |  | src/en/brainrotcomics |
| src/en/broccolisoup | en | 2175678633501332475 |  |  | manual | unresolved_search_request | src/en/broccolisoup/src/eu/kanade/tachiyomi/extension/en/broccolisoup/BroccoliSoup.kt:9 |
| src/en/bunmanga | en | 5944672760629857205 | madara |  | manual | custom_kotlin_override | src/en/bunmanga/src/eu/kanade/tachiyomi/extension/en/bunmanga/BunManga.kt:30 |
| src/en/buttsmithy | en | 5116114496934092518 |  |  | manual | unresolved_search_request | src/en/buttsmithy/src/eu/kanade/tachiyomi/extension/en/buttsmithy/Buttsmithy.kt:10 |
| src/en/cartoonporn | en | 7034264791241222160 | madara |  | manual | custom_kotlin_override | src/en/cartoonporn/src/eu/kanade/tachiyomi/extension/en/cartoonporn/CartoonPorn.kt:64 |
| src/en/cathexis | en | 7733083042654784258 |  |  | manual | unresolved_search_request | src/en/cathexis/src/eu/kanade/tachiyomi/extension/en/cathexis/Cathexis.kt:7 |
| src/en/characterdesignreferences | en | 2016619251694025505 |  |  | manual | unresolved_search_request | src/en/characterdesignreferences/src/eu/kanade/tachiyomi/extension/en/characterdesignreferences/CharacterDesignReferences.kt:10 |
| src/en/chikari | en | 8528134465693373218 |  |  | manual | custom_interceptor_or_protocol | src/en/chikari/src/eu/kanade/tachiyomi/extension/en/chikari/Chikari.kt:8 |
| src/en/clanmanhwa | en | 5510574955012226010 | zinmangaart | multisrc | passed |  | src/en/clanmanhwa |
| src/en/clonemanga | en | 5740849136135469941 |  |  | manual | unresolved_search_request | src/en/clonemanga/src/eu/kanade/tachiyomi/extension/en/clonemanga/CloneManga.kt:7 |
| src/en/clowncorps | en | 285164574089229147 |  |  | manual | unresolved_search_request | src/en/clowncorps/src/eu/kanade/tachiyomi/extension/en/clowncorps/ClownCorps.kt:15 |
| src/en/cocomic | en | 3544369893051520689 | madara |  | manual | custom_kotlin_override | src/en/cocomic/src/eu/kanade/tachiyomi/extension/en/cocomic/Cocomic.kt:8 |
| src/en/coffeemangaunoriginal | en | 2571489285618757730 | imperiomanhwa |  | blocked | blocked_webview | lib-multisrc/imperiomanhwa/src/eu/kanade/tachiyomi/multisrc/imperiomanhwa/ImperioManhwa.kt:204 |
| src/en/collectedcurios | en | 1896428900030795228 |  |  | manual | unresolved_search_request | src/en/collectedcurios/src/eu/kanade/tachiyomi/extension/en/collectedcurios/Collectedcurios.kt:7 |
| src/en/colorizedmangas | en | 2348696469980851942 |  |  | manual | unresolved_search_request | src/en/colorizedmangas/src/eu/kanade/tachiyomi/extension/en/colorizedmangas/ColorizedMangas.kt:7 |
| src/en/comicasura | en | 499082788596590240 | mangathemesia | multisrc | passed |  | src/en/comicasura |
| src/en/comichubfree | en | 2310489567413492709 |  |  | manual | unresolved_selectors | src/en/comichubfree/src/eu/kanade/tachiyomi/extension/en/comichubfree/ComicHubFree.kt:7 |
| src/en/comicland | en | 6347123306532384776 |  |  | manual | unresolved_json_mapping | src/en/comicland/src/eu/kanade/tachiyomi/extension/en/comicland/ComicLand.kt:8 |
| src/en/comix | en | 7537715367149829912 |  |  | blocked | blocked_webview | src/en/comix/src/eu/kanade/tachiyomi/extension/en/comix/SecureKey.kt:12 |
| src/en/comizy | en | 7716662751992549719 | mangak |  | manual | unsupported_theme | src/en/comizy/build.gradle.kts:11 |
| src/en/complexbowler | en | 6359307016277841551 |  |  | manual | unresolved_search_request | src/en/complexbowler/src/eu/kanade/tachiyomi/extension/en/complexbowler/ComplexBowler.kt:7 |
| src/en/coolmic | en | 5279120461134453793 |  |  | manual | custom_interceptor_or_protocol | src/en/coolmic/src/eu/kanade/tachiyomi/extension/en/coolmic/Coolmic.kt:11 |
| src/en/crunchyrollmanga | en | 2934265789747632994 |  |  | blocked | blocked_image_crypto | src/en/crunchyrollmanga/src/eu/kanade/tachiyomi/extension/en/crunchyrollmanga/ImageInterceptor.kt:18 |
| src/en/cucumbermanga | en | 3890119680043332770 | madara | multisrc | passed |  | src/en/cucumbermanga |
| src/en/cutiecomics | en | 7821715230468497947 |  | transpiled | passed |  | src/en/cutiecomics |
| src/en/dankefurslesen | en | 370316150648855996 | guya | multisrc | passed |  | src/en/dankefurslesen |
| src/en/darklegacycomics | en | 1650720534254409337 |  |  | manual | unresolved_search_request | src/en/darklegacycomics/src/eu/kanade/tachiyomi/extension/en/darklegacycomics/DarkLegacyComics.kt:7 |
| src/en/darkscience | en | 2059482759352416637 |  |  | manual | unresolved_search_request | src/en/darkscience/src/eu/kanade/tachiyomi/extension/en/darkscience/DarkScience.kt:7 |
| src/en/darthsdroids | en | 1395072850055110585 |  |  | manual | unresolved_search_request | src/en/darthsdroids/src/eu/kanade/tachiyomi/extension/en/darthsdroids/DarthsDroids.kt:8 |
| src/en/dashtoon | en | 5660868393218262003 |  |  | manual | custom_interceptor_or_protocol | src/en/dashtoon/src/eu/kanade/tachiyomi/extension/en/dashtoon/Dashtoon.kt:12 |
| src/en/dcuniverseinfinite | en | 3029240658650136439 |  |  | blocked | blocked_image_crypto | src/en/dcuniverseinfinite/src/eu/kanade/tachiyomi/extension/en/dcuniverseinfinite/DCUniverseInfinite.kt:17 |
| src/en/deathtollscans | en | 4722346859737894698 | foolslide | multisrc | passed |  | src/en/deathtollscans |
| src/en/decadencescans | en | 7432245132662185058 | madara | multisrc | passed |  | src/en/decadencescans |
| src/en/desirescans | en | 5668074094100591641 |  |  | manual | unresolved_search_request | src/en/desirescans/src/eu/kanade/tachiyomi/extension/en/desirescans/DesireScans.kt:7 |
| src/en/digitalcomicmuseum | en | 1057298314437889941 |  |  | manual | custom_post_body | src/en/digitalcomicmuseum/src/eu/kanade/tachiyomi/extension/en/digitalcomicmuseum/DigitalComicMuseum.kt:8 |
| src/en/divascans | en | 3513996752712952755 | vinetheme |  | blocked | native_bitmap_descramble | lib-multisrc/vinetheme/src/eu/kanade/tachiyomi/multisrc/vinetheme/FragmentInterceptor.kt:3 |
| src/en/dorotoons | en | 436321842284221700 |  |  | manual | custom_interceptor_or_protocol | src/en/dorotoons/src/eu/kanade/tachiyomi/extension/en/dorotoons/DoroToons.kt:15 |
| src/en/doujinio | en | 2738692054520731722 |  |  | blocked | native_bitmap_descramble | src/en/doujinio/src/eu/kanade/tachiyomi/extension/en/doujinio/WatermarkRemover.kt:3 |
| src/en/doujins | en | 3733450486998805728 |  |  | manual | unresolved_search_request | src/en/doujins/src/eu/kanade/tachiyomi/extension/en/doujins/Doujins.kt:8 |
| src/en/dragontea | en | 6573506892686767219 | madara | multisrc | passed |  | src/en/dragontea |
| src/en/drakescans | en | 7298341958704597260 | vinetheme |  | blocked | native_bitmap_descramble | lib-multisrc/vinetheme/src/eu/kanade/tachiyomi/multisrc/vinetheme/FragmentInterceptor.kt:3 |
| src/en/dreammanga | en | 5840012409601903972 |  |  | blocked | blocked_webview | src/en/dreammanga/src/eu/kanade/tachiyomi/extension/en/dreammanga/DreamManga.kt:176 |
| src/en/dynasty | en | 669095474988166464 |  |  | manual | custom_interceptor_or_protocol | src/en/dynasty/src/eu/kanade/tachiyomi/extension/en/dynasty/Dynasty.kt:16 |
| src/en/eahentai | en | 6252565297586539202 |  |  | manual | unresolved_search_request | src/en/eahentai/src/eu/kanade/tachiyomi/extension/en/eahentai/EAHentai.kt:8 |
| src/en/ebookrenta | en | 8412178155364465470 |  |  | blocked | blocked_image_crypto | src/en/ebookrenta/src/eu/kanade/tachiyomi/extension/en/ebookrenta/ImageInterceptor.kt:21 |
| src/en/eggporncomics | en | 7229505035165953281 |  |  | manual | unresolved_search_request | src/en/eggporncomics/src/eu/kanade/tachiyomi/extension/en/eggporncomics/Eggporncomics.kt:8 |
| src/en/egscomics | en | 6631281276194159210 |  |  | manual | unresolved_search_request | src/en/egscomics/src/eu/kanade/tachiyomi/extension/en/egscomics/ElGoonishShive.kt:7 |
| src/en/eighteenporncomic | en | 5133553291675008671 | manga18 | multisrc | passed |  | src/en/eighteenporncomic |
| src/en/eightmuses | en | 1802675169972965535 | eromuse |  | manual | unsupported_theme | src/en/eightmuses/build.gradle.kts:11 |
| src/en/eightmusesxxx | en | 2505371998253764970 |  |  | manual | unresolved_search_request | src/en/eightmusesxxx/src/eu/kanade/tachiyomi/extension/en/eightmusesxxx/EightMusesXxx.kt:7 |
| src/en/elanschool | en | 6159323532820101296 |  |  | manual | unresolved_search_request | src/en/elanschool/src/eu/kanade/tachiyomi/extension/en/elanschool/ElanSchool.kt:7 |
| src/en/elftoon | en | 7881856136524765210 | vinetheme |  | blocked | native_bitmap_descramble | lib-multisrc/vinetheme/src/eu/kanade/tachiyomi/multisrc/vinetheme/FragmentInterceptor.kt:3 |
| src/en/emaqi | en | 3383118804501081522 |  |  | blocked | blocked_image_crypto | src/en/emaqi/src/eu/kanade/tachiyomi/extension/en/emaqi/ImageInterceptor.kt:10 |
| src/en/erisscans | en | 8358420357808595754 | keyoapp | multisrc | passed |  | src/en/erisscans |
| src/en/ero18x | en | 5861653560535486832 | madara |  | blocked | blocked_webview | src/en/ero18x/src/eu/kanade/tachiyomi/extension/en/ero18x/Ero18x.kt:48 |
| src/en/erofus | en | 3054988613439396424 | eromuse |  | manual | unsupported_theme | src/en/erofus/build.gradle.kts:11 |
| src/en/erosscans | en | 1124131000360667434 | mangathemesia | multisrc | passed |  | src/en/erosscans |
| src/en/evascans | en | 1911019612901009263 | mangathemesia | multisrc | passed |  | src/en/evascans |
| src/en/existentialcomics | en | 684582342346256208 |  |  | manual | unresolved_search_request | src/en/existentialcomics/src/eu/kanade/tachiyomi/extension/en/existentialcomics/ExistentialComics.kt:7 |
| src/en/explosm | en | 491094567635736188 |  |  | manual | unresolved_search_request | src/en/explosm/src/eu/kanade/tachiyomi/extension/en/explosm/Explosm.kt:7 |
| src/en/extrafabulouscomics | en | 633679469952676219 |  |  | manual | custom_interceptor_or_protocol | src/en/extrafabulouscomics/src/eu/kanade/tachiyomi/extension/en/extrafabulouscomics/ExtraFabulousComics.kt:8 |
| src/en/ezmanga | en | 3317136566565343717 | ezmanhwa |  | manual | unsupported_theme | src/en/ezmanga/build.gradle.kts:11 |
| src/en/fairiesvstentacles | en | 5546045359057470664 |  |  | manual | unresolved_search_request | src/en/fairiesvstentacles/src/eu/kanade/tachiyomi/extension/en/fairiesvstentacles/FairiesVsTentacles.kt:13 |
| src/en/fanon | en | 8108607646357975667 |  |  | manual | custom_interceptor_or_protocol | src/en/fanon/src/eu/kanade/tachiyomi/extension/en/fanon/Fanon.kt:12 |
| src/en/flamecomics | en | 8531542650987673943 |  |  | manual | custom_interceptor_or_protocol | src/en/flamecomics/src/eu/kanade/tachiyomi/extension/en/flamecomics/FlameComics.kt:8 |
| src/en/fourporncomic | en | 3992984777516935224 | yiimanga | multisrc | passed |  | src/en/fourporncomic |
| src/en/frierenonline | en | 27704135061035291 | madara | multisrc | passed |  | src/en/frierenonline |
| src/en/fropi | en | 2370228991502152715 |  |  | manual | unresolved_search_request | src/en/fropi/src/eu/kanade/tachiyomi/extension/en/fropi/Fropi.kt:10 |
| src/en/futapo | en | 6194377622357855889 |  |  | manual | custom_interceptor_or_protocol | src/en/futapo/src/eu/kanade/tachiyomi/extension/en/futapo/Futapo.kt:7 |
| src/en/gakamangas | en | 5246625723235112128 | madara | multisrc | passed |  | src/en/gakamangas |
| src/en/galaxydegenscans | en | 4598626990187882152 | madara | multisrc | passed |  | src/en/galaxydegenscans |
| src/en/gedecomix | en | 3956136651279281107 | madara |  | manual | custom_kotlin_override | src/en/gedecomix/src/eu/kanade/tachiyomi/extension/en/gedecomix/GEDEComix.kt:38 |
| src/en/genztoons | en | 1061713767402958340 | keyoapp | multisrc | passed |  | src/en/genztoons |
| src/en/girlstop | en | 1368670128695001652 |  |  | manual | unresolved_selectors | src/en/girlstop/src/eu/kanade/tachiyomi/extension/en/girlstop/GirlsTop.kt:9 |
| src/en/goda | en | 4273874799952447458 | goda | multisrc | passed |  | src/en/goda |
| src/en/gourmetscans | en | 3694940277826033657 | madara | multisrc | passed |  | src/en/gourmetscans |
| src/en/grimscans | en | 8588684547293952127 | keyoapp | multisrc | passed |  | src/en/grimscans |
| src/en/grrlpower | en | 1991252499508931836 |  |  | manual | unresolved_search_request | src/en/grrlpower/src/eu/kanade/tachiyomi/extension/en/grrlpower/GrrlPower.kt:12 |
| src/en/gunnerkriggcourt | en | 6036325841864340105 |  |  | manual | unresolved_search_request | src/en/gunnerkriggcourt/src/eu/kanade/tachiyomi/extension/en/gunnerkriggcourt/GunnerkriggCourt.kt:7 |
| src/en/guya | en | 4637971935551651734 | guya | multisrc | passed |  | src/en/guya |
| src/en/gwtb | en | 4006397036545425884 |  |  | manual | unresolved_search_request | src/en/gwtb/src/eu/kanade/tachiyomi/extension/en/gwtb/GWTB.kt:7 |
| src/en/hachirumi | en | 593241987912872030 | guya | multisrc | passed |  | src/en/hachirumi |
| src/en/harimangacouk | en | 8911626613728790952 | zinmangaart | multisrc | passed |  | src/en/harimangacouk |
| src/en/harimangauscom | en | 8958939019114717552 | zinmangaart | multisrc | passed |  | src/en/harimangauscom |
| src/en/hdporncomics | en | 6702817541121796440 |  |  | manual | unresolved_search_request | src/en/hdporncomics/src/eu/kanade/tachiyomi/extension/en/hdporncomics/HDPornComics.kt:8 |
| src/en/hentai18 | en | 1054622014336587048 |  | transpiled | passed |  | src/en/hentai18 |
| src/en/hentai1io | en | 8561426018751869351 | madara | multisrc | passed |  | src/en/hentai1io |
| src/en/hentai20lol | en | 3598862142817438721 | yiimanga | multisrc | passed |  | src/en/hentai20lol |
| src/en/hentai4free | en | 6625474581258090106 | madara |  | manual | custom_kotlin_override | src/en/hentai4free/src/eu/kanade/tachiyomi/extension/en/hentai4free/Hentai4Free.kt:25 |
| src/en/hentaidad | en | 4395452767720916400 |  |  | manual | unresolved_search_request | src/en/hentaidad/src/eu/kanade/tachiyomi/extension/en/hentaidad/HentaiDad.kt:8 |
| src/en/hentaideck | en | 3060711657360263651 | mangathemesia | multisrc | passed |  | src/en/hentaideck |
| src/en/hentaidesi | en | 1428377199095994277 | mangathemesia | multisrc | passed |  | src/en/hentaidesi |
| src/en/hentaifc | en | 4541545529482216024 |  |  | manual | unresolved_selectors | src/en/hentaifc/src/eu/kanade/tachiyomi/extension/en/hentaifc/HentaiFC.kt:8 |
| src/en/hentaiforce | en | 3523945650915299214 |  |  | manual | unresolved_search_request | src/en/hentaiforce/src/eu/kanade/tachiyomi/extension/en/hentaiforce/HentaiForce.kt:10 |
| src/en/hentaifull | en | 5224200195412086514 |  |  | manual | unresolved_search_request | src/en/hentaifull/src/eu/kanade/tachiyomi/extension/en/hentaifull/HentaiFull.kt:8 |
| src/en/hentaihere | en | 7266624490370375187 |  |  | manual | unresolved_selectors | src/en/hentaihere/src/eu/kanade/tachiyomi/extension/en/hentaihere/HentaiHere.kt:8 |
| src/en/hentaikisu | en | 5345672200867563334 |  |  | manual | unresolved_selectors | src/en/hentaikisu/src/eu/kanade/tachiyomi/extension/en/hentaikisu/HentaiKisu.kt:8 |
| src/en/hentaikun | en | 2420370334023011697 |  |  | manual | custom_interceptor_or_protocol | src/en/hentaikun/src/eu/kanade/tachiyomi/extension/en/hentaikun/HentaiKun.kt:7 |
| src/en/hentainexus | en | 7719798645438596394 |  |  | manual | unresolved_search_request | src/en/hentainexus/src/eu/kanade/tachiyomi/extension/en/hentainexus/HentaiNexus.kt:13 |
| src/en/hentaipill | en | 5744141040135150417 |  | transpiled | passed |  | src/en/hentaipill |
| src/en/hentairead | en | 2299981010822511979 |  |  | manual | unresolved_search_request | src/en/hentairead/src/eu/kanade/tachiyomi/extension/en/hentairead/Hentairead.kt:12 |
| src/en/hentaireadio | en | 1055804712296309124 |  | transpiled | passed |  | src/en/hentaireadio |
| src/en/hentaitnt | en | 1823408414151467671 |  |  | manual | unresolved_selectors | src/en/hentaitnt/src/eu/kanade/tachiyomi/extension/en/hentaitnt/HentaiTnT.kt:13 |
| src/en/hentaixcomic | en | 7664311260874726882 | madara | multisrc | passed |  | src/en/hentaixcomic |
| src/en/hentaixdickgirl | en | 918523496924275699 | madara | multisrc | passed |  | src/en/hentaixdickgirl |
| src/en/hentaixyuri | en | 1089473637776666044 | madara | multisrc | passed |  | src/en/hentaixyuri |
| src/en/hentaiyoga | en | 4629014421013059878 |  |  | manual | unresolved_search_request | src/en/hentaiyoga/src/eu/kanade/tachiyomi/extension/en/hentaiyoga/HentaiYoga.kt:7 |
| src/en/hentara | en | 7009504251263254629 |  |  | manual | unresolved_search_request | src/en/hentara/src/eu/kanade/tachiyomi/extension/en/hentara/Hentara.kt:9 |
| src/en/heytoon | en | 5192468917881435636 |  |  | manual | unresolved_search_request | src/en/heytoon/src/eu/kanade/tachiyomi/extension/en/heytoon/HeyToon.kt:8 |
| src/en/hiperdex | en | 3064755045370217842 | hiper |  | blocked | blocked_webview | lib-multisrc/hiper/src/eu/kanade/tachiyomi/multisrc/hiper/Hiper.kt:225 |
| src/en/hivescans | en | 6311653253665366075 | iken |  | manual | unsupported_theme | src/en/hivescans/build.gradle.kts:12 |
| src/en/hiveworks | en | 6620819060709781499 |  |  | manual | unresolved_search_request | src/en/hiveworks/src/eu/kanade/tachiyomi/extension/en/hiveworks/Hiveworks.kt:9 |
| src/en/hm2d | en | 7329798563365402763 | madara | multisrc | passed |  | src/en/hm2d |
| src/en/honkaiimpact | en | 5652636928388608981 |  |  | manual | unresolved_search_request | src/en/honkaiimpact/src/eu/kanade/tachiyomi/extension/en/honkaiimpact/Honkaiimpact.kt:7 |
| src/en/hunlightcomics | en | 3876544289472679486 | madara | multisrc | passed |  | src/en/hunlightcomics |
| src/en/hyakuro | en | 4981643024311726529 |  |  | manual | unresolved_search_request | src/en/hyakuro/src/eu/kanade/tachiyomi/extension/en/hyakuro/Hyakuro.kt:8 |
| src/en/hypercomic | en | 793310137619152855 |  |  | manual | unresolved_selectors | src/en/hypercomic/src/eu/kanade/tachiyomi/extension/en/hypercomic/Hypercomic.kt:8 |
| src/en/ilikecomix | en | 630837345003448937 |  |  | manual | unresolved_selectors | src/en/ilikecomix/src/eu/kanade/tachiyomi/extension/en/ilikecomix/ILikeComix.kt:7 |
| src/en/infinitescan | en | 8292631754651560785 |  |  | manual | unresolved_search_request | src/en/infinitescan/src/eu/kanade/tachiyomi/extension/en/infinitescan/InfiniteScan.kt:8 |
| src/en/infinityscans | en | 7769612119788415733 |  |  | blocked | blocked_webview | src/en/infinityscans/src/eu/kanade/tachiyomi/extension/en/infinityscans/WebviewInterceptor.kt:35 |
| src/en/inkora | en | 3924688286823005722 |  |  | manual | unresolved_search_request | src/en/inkora/src/eu/kanade/tachiyomi/extension/en/inkora/Inkora.kt:7 |
| src/en/inkr | en | 6949560025265725268 |  |  | blocked | blocked_image_crypto | src/en/inkr/src/eu/kanade/tachiyomi/extension/en/inkr/ImageInterceptor.kt:10 |
| src/en/iromanga | en | 7441511735692249553 |  |  | manual | unresolved_json_mapping | src/en/iromanga/src/eu/kanade/tachiyomi/extension/en/iromanga/IroManga.kt:8 |
| src/en/irovedout | en | 8197175895739916188 |  |  | manual | unresolved_search_request | src/en/irovedout/src/eu/kanade/tachiyomi/extension/en/irovedout/IRovedOut.kt:7 |
| src/en/jnovel | en | 2482510125735992610 |  |  | manual | custom_interceptor_or_protocol | src/en/jnovel/src/eu/kanade/tachiyomi/extension/en/jnovel/JNovel.kt:12 |
| src/en/kaijimangaonline | en | 4534836110470234374 | solomanga | multisrc | passed |  | src/en/kaijimangaonline |
| src/en/kaizenscan | en | 1145415569668934781 | keyoapp | multisrc | passed |  | src/en/kaizenscan |
| src/en/kaliscanorg | en | 5815628626283130746 | madara | multisrc | passed |  | src/en/kaliscanorg |
| src/en/kaliscansorg | en | 1879005209022234038 |  |  | manual | unresolved_search_request | src/en/kaliscansorg/src/eu/kanade/tachiyomi/extension/en/kaliscansorg/KaliScansOrg.kt:8 |
| src/en/kappabeast | en | 2598579144085032375 |  |  | manual | unresolved_search_request | src/en/kappabeast/src/eu/kanade/tachiyomi/extension/en/kappabeast/KappaBeast.kt:9 |
| src/en/kaynscans | en | 6622233282902198923 | vinetheme |  | blocked | native_bitmap_descramble | lib-multisrc/vinetheme/src/eu/kanade/tachiyomi/multisrc/vinetheme/FragmentInterceptor.kt:3 |
| src/en/keenspot | en | 3133607736276627986 |  |  | manual | unresolved_search_request | src/en/keenspot/src/eu/kanade/tachiyomi/extension/en/keenspot/TwoKinds.kt:7 |
| src/en/kemonocafe | en | 8676020771282634711 |  |  | manual | unresolved_search_request | src/en/kemonocafe/src/eu/kanade/tachiyomi/extension/en/kemonocafe/KemonoCafe.kt:8 |
| src/en/kenscans | en | 7831933086917318633 | renascans |  | manual | unsupported_theme | src/en/kenscans/build.gradle.kts:9 |
| src/en/kensscan | en | 8764527828239838961 | madara |  | manual | custom_kotlin_override | src/en/kensscan/src/eu/kanade/tachiyomi/extension/en/kensscan/Kensscan.kt:48 |
| src/en/keroscans | en | 7842256049285233541 |  |  | manual | unresolved_selectors | src/en/keroscans/src/eu/kanade/tachiyomi/extension/en/keroscans/Keroscans.kt:10 |
| src/en/kewnscans | en | 2816768640766208312 | keyoapp | multisrc | passed |  | src/en/kewnscans |
| src/en/killsixbilliondemons | en | 5520021760150818261 |  |  | manual | unresolved_search_request | src/en/killsixbilliondemons/src/eu/kanade/tachiyomi/extension/en/killsixbilliondemons/KillSixBillionDemons.kt:12 |
| src/en/kingcomix | en | 8953466777316975228 |  |  | manual | unresolved_selectors | src/en/kingcomix/src/eu/kanade/tachiyomi/extension/en/kingcomix/KingComiX.kt:8 |
| src/en/kingofshojo | en | 9153097368891994905 | mangathemesia | multisrc | passed |  | src/en/kingofshojo |
| src/en/kissmangain | en | 3112384885023225761 | madara | multisrc | passed |  | src/en/kissmangain |
| src/en/kitsunedawn | en | 7739452864322240494 | keyoapp | multisrc | passed |  | src/en/kitsunedawn |
| src/en/kmanga | en | 8143442163119480220 |  |  | blocked | native_bitmap_descramble | src/en/kmanga/src/eu/kanade/tachiyomi/extension/en/kmanga/ImageInterceptor.kt:3 |
| src/en/kodansha | en | 8879500923091081231 |  |  | manual | custom_interceptor_or_protocol | src/en/kodansha/src/eu/kanade/tachiyomi/extension/en/kodansha/Kodansha.kt:11 |
| src/en/komix | en | 6862842453918709699 |  |  | manual | unresolved_selectors | src/en/komix/src/eu/kanade/tachiyomi/extension/en/komix/Komix.kt:7 |
| src/en/kotokotek | en | 3080817756216633355 |  |  | manual | custom_interceptor_or_protocol | src/en/kotokotek/src/eu/kanade/tachiyomi/extension/en/kotokotek/Kotokotek.kt:8 |
| src/en/ksgroupscans | en | 4307007494151154546 | madara | multisrc | passed |  | src/en/ksgroupscans |
| src/en/kunmangacouk | en | 2059091935143168125 | zinmangaart | multisrc | passed |  | src/en/kunmangacouk |
| src/en/kunmangaonline | en | 7947062020376654174 | zinmangaart | multisrc | passed |  | src/en/kunmangaonline |
| src/en/kuramanga | en | 7076475127850729187 |  |  | manual | unresolved_json_mapping | src/en/kuramanga/src/eu/kanade/tachiyomi/extension/en/kuramanga/KuraManga.kt:7 |
| src/en/lagoonscans | en | 7925933833035450162 | mangathemesia | multisrc | passed |  | src/en/lagoonscans |
| src/en/lazymonkiscans | en | 7621495388133559436 |  |  | manual | custom_interceptor_or_protocol | src/en/lazymonkiscans/src/eu/kanade/tachiyomi/extension/en/lazymonkiscans/LazyMonkiScans.kt:10 |
| src/en/leslievictims | en | 1228130671216317629 |  |  | manual | unresolved_search_request | src/en/leslievictims/src/eu/kanade/tachiyomi/extension/en/leslievictims/LeslieAndVictims.kt:8 |
| src/en/lgbtics | en | 4306337471481207984 | madara |  | manual | custom_kotlin_override | src/en/lgbtics/src/eu/kanade/tachiyomi/extension/en/lgbtics/Lgbtics.kt:78 |
| src/en/lgbtoon | en | 7348724258803698620 |  |  | manual | unresolved_search_request | src/en/lgbtoon/src/eu/kanade/tachiyomi/extension/en/lgbtoon/LGBToon.kt:10 |
| src/en/lhtranslation | en | 8802607595629671202 | madara | multisrc | passed |  | src/en/lhtranslation |
| src/en/lilymanga | en | 4480996639887718467 | madara | multisrc | passed |  | src/en/lilymanga |
| src/en/linkmanga | en | 8622937201319058235 | madara | multisrc | passed |  | src/en/linkmanga |
| src/en/loadingartist | en | 1555415289901855998 |  |  | manual | unresolved_search_request | src/en/loadingartist/src/eu/kanade/tachiyomi/extension/en/loadingartist/LoadingArtist.kt:7 |
| src/en/lolobun | en | 5291930108967632324 |  |  | manual | unresolved_json_mapping | src/en/lolobun/src/eu/kanade/tachiyomi/extension/en/lolobun/Lolobun.kt:11 |
| src/en/lovesjanescans | en | 3971812949560196318 | madara | multisrc | passed |  | src/en/lovesjanescans |
| src/en/luascans | en | 972271455406675873 | heancms | multisrc | passed |  | src/en/luascans |
| src/en/luminaretranslations | en | 1698654724978495521 |  |  | manual | unresolved_search_request | src/en/luminaretranslations/src/eu/kanade/tachiyomi/extension/en/luminaretranslations/LuminareTranslations.kt:7 |
| src/en/lunatoons | en | 4513668905743562887 | keyoapp | multisrc | passed |  | src/en/lunatoons |
| src/en/luxmanga | en | 9066204719461145317 |  |  | manual | unresolved_search_request | src/en/luxmanga/src/eu/kanade/tachiyomi/extension/en/luxmanga/LuxManga.kt:12 |
| src/en/madaradex | en | 2136088453725931591 | madara |  | blocked | blocked_image_crypto | src/en/madaradex/src/eu/kanade/tachiyomi/extension/en/madaradex/ReaderInterceptor.kt:9 |
| src/en/madarascans | en | 9025563662441338944 | mangathemesia | multisrc | passed |  | src/en/madarascans |
| src/en/madokami | en | 7291521832235473745 |  |  | manual | custom_interceptor_or_protocol | src/en/madokami/src/eu/kanade/tachiyomi/extension/en/madokami/Madokami.kt:13 |
| src/en/magusmanga | en | 1589747287364201069 |  |  | manual | unresolved_search_request | src/en/magusmanga/src/eu/kanade/tachiyomi/extension/en/magusmanga/MagusManga.kt:11 |
| src/en/mahouirexnohentaikarte | en | 1698910827692369662 |  |  | manual | unresolved_search_request | src/en/mahouirexnohentaikarte/src/eu/kanade/tachiyomi/extension/en/mahouirexnohentaikarte/Mahouirexnohentaikarte.kt:7 |
| src/en/maidsamamangaonline | en | 7167497376777041176 | solomanga | multisrc | passed |  | src/en/maidsamamangaonline |
| src/en/manga18club | en | 3436561761894030433 | manga18 | multisrc | passed |  | src/en/manga18club |
| src/en/manga18free | en | 4446818596127611511 | madara | multisrc | passed |  | src/en/manga18free |
| src/en/manga18x | en | 6802623574377987877 | madara | multisrc | passed |  | src/en/manga18x |
| src/en/mangabat | en | 4215511432986138970 | mangabox |  | blocked | native_bitmap_descramble | lib-multisrc/mangabox/src/eu/kanade/tachiyomi/multisrc/mangabox/MangaBox.kt:4 |
| src/en/mangabay | en | 2338066431666790211 |  |  | blocked | blocked_webview | src/en/mangabay/src/eu/kanade/tachiyomi/extension/en/mangabay/DleGuardResolver.kt:61 |
| src/en/mangabolt | en | 2479028501198536052 |  |  | manual | unresolved_search_request | src/en/mangabolt/src/eu/kanade/tachiyomi/extension/en/mangabolt/MangaBolt.kt:7 |
| src/en/mangabuddy | en | 5020395055978987501 | mangak |  | manual | unsupported_theme | src/en/mangabuddy/build.gradle.kts:11 |
| src/en/mangacherri | en | 9127501903906189261 |  |  | manual | unresolved_search_request | src/en/mangacherri/src/eu/kanade/tachiyomi/extension/en/mangacherri/MangaCherri.kt:8 |
| src/en/mangack | en | 7208855238528281651 |  |  | manual | unresolved_search_request | src/en/mangack/src/eu/kanade/tachiyomi/extension/en/mangack/Mangack.kt:9 |
| src/en/mangacloud | en | 8787213233662904706 |  |  | manual | custom_post_body | src/en/mangacloud/src/eu/kanade/tachiyomi/extension/en/mangacloud/MangaCloud.kt:11 |
| src/en/mangadass | en | 5571661567325096882 | yiimadara | multisrc | passed |  | src/en/mangadass |
| src/en/mangade | en | 3447999145778061665 |  |  | manual | unresolved_search_request | src/en/mangade/src/eu/kanade/tachiyomi/extension/en/mangade/MangaDE.kt:8 |
| src/en/mangademon | en | 2900023289777642714 |  | transpiled | passed |  | src/en/mangademon |
| src/en/mangadistrict | en | 2964723819258267786 | madara |  | manual | custom_kotlin_override | src/en/mangadistrict/src/eu/kanade/tachiyomi/extension/en/mangadistrict/MangaDistrict.kt:44 |
| src/en/mangadrama | en | 3174596843279946873 | initmanga |  | blocked | native_bitmap_descramble | lib-multisrc/initmanga/src/eu/kanade/tachiyomi/multisrc/initmanga/ImageProtector.kt:3 |
| src/en/mangaeclipse | en | 5229341270935044914 | madara | multisrc | passed |  | src/en/mangaeclipse |
| src/en/mangaforfreecom | en | 1099222169691387069 | madara | multisrc | passed |  | src/en/mangaforfreecom |
| src/en/mangafox | en | 6484561431658238800 |  |  | manual | unresolved_search_request | src/en/mangafox/src/eu/kanade/tachiyomi/extension/en/mangafox/MangaFox.kt:10 |
| src/en/mangafoxfun | en | 8144054169452081697 | mangahub |  | manual | requires_session | src/en/mangafoxfun/src/eu/kanade/tachiyomi/extension/en/mangafoxfun/MangaFoxFun.kt:1 |
| src/en/mangafreak | en | 1201694572804778862 |  | transpiled | passed |  | src/en/mangafreak |
| src/en/mangafree | en | 3386549954655095711 | madara | multisrc | passed |  | src/en/mangafree |
| src/en/mangagg | en | 8173282214298911566 | madara | multisrc | passed |  | src/en/mangagg |
| src/en/mangago | en | 2470059397662084186 |  |  | blocked | native_bitmap_descramble | src/en/mangago/src/eu/kanade/tachiyomi/extension/en/mangago/Descrambler.kt:3 |
| src/en/mangahen | en | 6602595408477221375 |  |  | manual | unresolved_search_request | src/en/mangahen/src/eu/kanade/tachiyomi/extension/en/mangahen/Gensura.kt:11 |
| src/en/mangahere | en | 2 |  |  | manual | unresolved_search_request | src/en/mangahere/src/eu/kanade/tachiyomi/extension/en/mangahere/Mangahere.kt:11 |
| src/en/mangahereonl | en | 3901872639081578162 | mangahub |  | manual | requires_session | src/en/mangahereonl/src/eu/kanade/tachiyomi/extension/en/mangahereonl/MangaHereOnl.kt:1 |
| src/en/mangahome | en | 933332296024902732 |  |  | manual | unresolved_search_request | src/en/mangahome/src/eu/kanade/tachiyomi/extension/en/mangahome/MangaHome.kt:9 |
| src/en/mangahot | en | 1536742225206613908 | madara |  | manual | custom_kotlin_override | src/en/mangahot/src/eu/kanade/tachiyomi/extension/en/mangahot/Mangahot.kt:62 |
| src/en/mangahubio | en | 4758858684982406533 | mangahub |  | manual | requires_session | src/en/mangahubio/src/eu/kanade/tachiyomi/extension/en/mangahubio/MangaHubIo.kt:1 |
| src/en/mangakakalot | en | 2528986671771677900 | mangabox |  | blocked | native_bitmap_descramble | lib-multisrc/mangabox/src/eu/kanade/tachiyomi/multisrc/mangabox/MangaBox.kt:4 |
| src/en/mangakakalotfun | en | 6491120161556233904 | mangahub |  | manual | requires_session | src/en/mangakakalotfun/src/eu/kanade/tachiyomi/extension/en/mangakakalotfun/MangakakalotFun.kt:1 |
| src/en/mangakatana | en | 3170561626848540385 |  |  | manual | unresolved_search_request | src/en/mangakatana/src/eu/kanade/tachiyomi/extension/en/mangakatana/MangaKatana.kt:13 |
| src/en/mangalix | en | 2280035516075993115 |  |  | manual | unresolved_search_request | src/en/mangalix/src/eu/kanade/tachiyomi/extension/en/mangalix/Mangalix.kt:8 |
| src/en/mangamaniacs | en | 5502656519292762717 | madara | multisrc | passed |  | src/en/mangamaniacs |
| src/en/mangamelon | en | 7505916148185744347 |  |  | manual | unresolved_search_request | src/en/mangamelon/src/eu/kanade/tachiyomi/extension/en/mangamelon/Mangamelon.kt:7 |
| src/en/mangamo | en | 6458420328066857684 |  |  | manual | custom_interceptor_or_protocol | src/en/mangamo/src/eu/kanade/tachiyomi/extension/en/mangamo/Mangamo.kt:17 |
| src/en/mangamob | en | 954997815643613941 |  |  | manual | unresolved_search_request | src/en/mangamob/src/eu/kanade/tachiyomi/extension/en/mangamob/Comivex.kt:10 |
| src/en/mangamtl | en | 982107901593634388 | manhuarm |  | blocked | blocked_image_crypto | lib-multisrc/manhuarm/src/eu/kanade/tachiyomi/multisrc/manhuarm/Manhuarm.kt:266 |
| src/en/manganel | en | 678343830630527432 | mangahub |  | manual | requires_session | src/en/manganel/src/eu/kanade/tachiyomi/extension/en/manganel/MangaNel.kt:1 |
| src/en/manganelo | en | 1024627298672457456 | mangabox |  | blocked | native_bitmap_descramble | lib-multisrc/mangabox/src/eu/kanade/tachiyomi/multisrc/mangabox/MangaBox.kt:4 |
| src/en/manganow | en | 855054225815309342 | mangareader | multisrc | passed |  | src/en/manganow |
| src/en/mangaonlinefun | en | 5320360676060919240 | mangahub |  | manual | requires_session | src/en/mangaonlinefun/src/eu/kanade/tachiyomi/extension/en/mangaonlinefun/MangaOnlineFun.kt:1 |
| src/en/mangaowlio | en | 2031498907928923621 | madara | multisrc | passed |  | src/en/mangaowlio |
| src/en/mangapandaonl | en | 7661417715431651982 | mangahub |  | manual | requires_session | src/en/mangapandaonl/src/eu/kanade/tachiyomi/extension/en/mangapandaonl/MangaPandaOnl.kt:1 |
| src/en/mangaparktv | en | 4265503553734005106 | madara | multisrc | passed |  | src/en/mangaparktv |
| src/en/mangapill | en | 8448310129093543312 |  | transpiled | passed |  | src/en/mangapill |
| src/en/mangaplaza | en | 2236200885810873895 |  |  | blocked | blocked_bitmap_drm | src/en/mangaplaza/src/eu/kanade/tachiyomi/extension/en/mangaplaza/MangaPlaza.kt:8 |
| src/en/mangarawclub | en | 734865402529567092 |  |  | manual | unresolved_search_request | src/en/mangarawclub/src/eu/kanade/tachiyomi/extension/en/mangarawclub/MangaRawClub.kt:10 |
| src/en/mangareadersite | en | 2527199067559866087 | mangahub |  | manual | requires_session | src/en/mangareadersite/src/eu/kanade/tachiyomi/extension/en/mangareadersite/MangaReaderSite.kt:1 |
| src/en/mangareadorg | en | 2681651342533848540 | madara | multisrc | passed |  | src/en/mangareadorg |
| src/en/mangastash | en | 5621160175015051314 |  | transpiled | passed |  | src/en/mangastash |
| src/en/mangasushi | en | 3606721916149050760 | madara | multisrc | passed |  | src/en/mangasushi |
| src/en/mangatellers | en | 3478835885302345699 | foolslide | multisrc | passed |  | src/en/mangatellers |
| src/en/mangatoday | en | 868511056418443637 | mangahub |  | manual | requires_session | src/en/mangatoday/src/eu/kanade/tachiyomi/extension/en/mangatoday/MangaToday.kt:1 |
| src/en/mangatown | en | 2703831045012166262 |  | transpiled | passed |  | src/en/mangatown |
| src/en/mangatrend | en | 1983630122600815139 | mangathemesia | multisrc | passed |  | src/en/mangatrend |
| src/en/mangauno | en | 4237239660432093896 |  |  | manual | unresolved_json_mapping | src/en/mangauno/src/eu/kanade/tachiyomi/extension/en/mangauno/Mangauno.kt:12 |
| src/en/mangayi | en | 712011166912060070 |  |  | manual | unresolved_search_request | src/en/mangayi/src/eu/kanade/tachiyomi/extension/en/mangayi/MangaYi.kt:9 |
| src/en/manhuahot | en | 7638481723868333116 | madara | multisrc | passed |  | src/en/manhuahot |
| src/en/manhuanext | en | 3544957587727489204 | madara | multisrc | passed |  | src/en/manhuanext |
| src/en/manhuaplus | en | 9030178752551947945 | madara | multisrc | passed |  | src/en/manhuaplus |
| src/en/manhuaplusorg | en | 5075089422240578347 | liliana | multisrc | passed |  | src/en/manhuaplusorg |
| src/en/manhuaplustop | en | 8481144117764948107 |  |  | manual | unresolved_search_request | src/en/manhuaplustop/src/eu/kanade/tachiyomi/extension/en/manhuaplustop/ManhuaPlusTop.kt:9 |
| src/en/manhuatop | en | 1903782575226230108 |  |  | manual | unresolved_selectors | src/en/manhuatop/src/eu/kanade/tachiyomi/extension/en/manhuatop/ManhuaTop.kt:8 |
| src/en/manhuausunoriginal | en | 2037138148945354088 | madara | multisrc | passed |  | src/en/manhuausunoriginal |
| src/en/manhwa18 | en | 28198508135984457 |  |  | manual | unresolved_search_request | src/en/manhwa18/src/eu/kanade/tachiyomi/extension/en/manhwa18/Manhwa18.kt:7 |
| src/en/manhwa18dash | en | 964627071039073400 |  |  | manual | unresolved_search_request | src/en/manhwa18dash/src/eu/kanade/tachiyomi/extension/en/manhwa18dash/Manhwa18Dash.kt:7 |
| src/en/manhwa18today | en | 5795673090229968734 | madara | multisrc | passed |  | src/en/manhwa18today |
| src/en/manhwa18tx | en | 1509372624702907317 | yiimanga | multisrc | passed |  | src/en/manhwa18tx |
| src/en/manhwa210 | en | 3248855109192504827 |  |  | manual | unresolved_search_request | src/en/manhwa210/src/eu/kanade/tachiyomi/extension/en/manhwa210/Manhwa210.kt:7 |
| src/en/manhwa68 | en | 2676315620251021475 | madara | multisrc | passed |  | src/en/manhwa68 |
| src/en/manhwabuddy | en | 397029358682805931 | yiimanga | multisrc | passed |  | src/en/manhwabuddy |
| src/en/manhwacomics | en | 3386088694317815151 | madara | multisrc | passed |  | src/en/manhwacomics |
| src/en/manhwaddict | en | 562792527363909585 | yiimanga | multisrc | passed |  | src/en/manhwaddict |
| src/en/manhwaden | en | 7672439791159944710 | madara | multisrc | passed |  | src/en/manhwaden |
| src/en/manhwafan | en | 3313733609433811176 | zinmangaart | multisrc | passed |  | src/en/manhwafan |
| src/en/manhwagalaxy | en | 7576857265985588198 | yiimanga | multisrc | passed |  | src/en/manhwagalaxy |
| src/en/manhwah | en | 3556998591219610081 |  |  | manual | custom_interceptor_or_protocol | src/en/manhwah/src/eu/kanade/tachiyomi/extension/en/manhwah/ManhwaH.kt:10 |
| src/en/manhwahubto | en | 3868891550336834170 | madara | multisrc | passed |  | src/en/manhwahubto |
| src/en/manhwalike | en | 3472935303493224823 |  | transpiled | passed |  | src/en/manhwalike |
| src/en/manhwaonline | en | 6460882153975501439 | yiimanga | multisrc | passed |  | src/en/manhwaonline |
| src/en/manhwaread | en | 492596911850505683 |  |  | manual | unresolved_json_mapping | src/en/manhwaread/src/eu/kanade/tachiyomi/extension/en/manhwaread/ManhwaRead.kt:8 |
| src/en/manhwareads | en | 3315938131690984352 | madara | multisrc | passed |  | src/en/manhwareads |
| src/en/manhwatoon | en | 3590279382085161370 | madara |  | manual | custom_kotlin_override | src/en/manhwatoon/src/eu/kanade/tachiyomi/extension/en/manhwatoon/ManhwaToon.kt:33 |
| src/en/manhwatop | en | 5177484976652938680 | madara | multisrc | passed |  | src/en/manhwatop |
| src/en/manhwaus | en | 3074048504222281188 | yiimadara | multisrc | passed |  | src/en/manhwaus |
| src/en/manhwax | en | 6800665234733328599 |  |  | manual | unresolved_search_request | src/en/manhwax/src/eu/kanade/tachiyomi/extension/en/manhwax/ManhwaX.kt:7 |
| src/en/manhwaz | en | 651625426989893977 |  |  | manual | unresolved_selectors | src/en/manhwaz/src/eu/kanade/tachiyomi/extension/en/manhwaz/Manhwaz.kt:9 |
| src/en/manhwazone | en | 618830122769950563 |  |  | manual | unresolved_selectors | src/en/manhwazone/src/eu/kanade/tachiyomi/extension/en/manhwazone/ManhwaZone.kt:8 |
| src/en/megatokyo | en | 2609498548705590664 |  |  | manual | unresolved_search_request | src/en/megatokyo/src/eu/kanade/tachiyomi/extension/en/megatokyo/Megatokyo.kt:8 |
| src/en/mehgazone | en | 2698265163169248715 |  |  | manual | custom_interceptor_or_protocol | src/en/mehgazone/src/eu/kanade/tachiyomi/extension/en/mehgazone/Mehgazone.kt:24 |
| src/en/meitoon | en | 3314074618469377356 | keyoapp | multisrc | passed |  | src/en/meitoon |
| src/en/mgreadio | en | 15083818169656208 | initmanga |  | blocked | native_bitmap_descramble | lib-multisrc/initmanga/src/eu/kanade/tachiyomi/multisrc/initmanga/ImageProtector.kt:3 |
| src/en/milftoon | en | 4002667303103881826 |  |  | manual | unresolved_selectors | src/en/milftoon/src/eu/kanade/tachiyomi/extension/en/milftoon/Milftoon.kt:7 |
| src/en/mistscans | en | 5732165121603348598 | keyoapp | multisrc | passed |  | src/en/mistscans |
| src/en/mlbblore | en | 1211137741907860722 |  |  | manual | unresolved_search_request | src/en/mlbblore/src/eu/kanade/tachiyomi/extension/en/mlbblore/MLBBLore.kt:7 |
| src/en/monochromecustom | en | 1373514020932708527 | monochrome |  | manual | custom_kotlin_override | src/en/monochromecustom/src/eu/kanade/tachiyomi/extension/en/monochromecustom/MonochromeCustom.kt:1 |
| src/en/monochromescans | en | 6808348229250819000 | monochrome | multisrc | passed |  | src/en/monochromescans |
| src/en/multporn | en | 1483013328567191791 |  |  | manual | unresolved_search_request | src/en/multporn/src/eu/kanade/tachiyomi/extension/en/multporn/Multporn.kt:7 |
| src/en/murimscan | en | 5524031489110351257 | zeistmanga | multisrc | passed |  | src/en/murimscan |
| src/en/myadultcomics | en | 4116931674173505341 |  |  | manual | unresolved_search_request | src/en/myadultcomics/src/eu/kanade/tachiyomi/extension/en/myadultcomics/MyAdultComics.kt:8 |
| src/en/myhentaicomics | en | 4899971628155084225 |  |  | manual | unresolved_selectors | src/en/myhentaicomics/src/eu/kanade/tachiyomi/extension/en/myhentaicomics/MyHentaiComics.kt:8 |
| src/en/myhentaigallery | en | 7327582601422280123 |  |  | manual | unresolved_selectors | src/en/myhentaigallery/src/eu/kanade/tachiyomi/extension/en/myhentaigallery/MyHentaiGallery.kt:8 |
| src/en/mymangalist | en | 623462228636558691 |  |  | manual | unresolved_search_request | src/en/mymangalist/src/eu/kanade/tachiyomi/extension/en/mymangalist/MyMangaList.kt:7 |
| src/en/myreadingcomic | en | 2242106898634732967 | yiimanga | multisrc | passed |  | src/en/myreadingcomic |
| src/en/mythtoons | en | 4095669960873681987 |  |  | manual | unresolved_search_request | src/en/mythtoons/src/eu/kanade/tachiyomi/extension/en/mythtoons/MythToons.kt:7 |
| src/en/neonichiban | en | 4552214939770602627 |  |  | manual | custom_interceptor_or_protocol | src/en/neonichiban/src/eu/kanade/tachiyomi/extension/en/neonichiban/NeonIchiban.kt:12 |
| src/en/nexcomic | en | 3024771939240549070 |  |  | manual | unresolved_search_request | src/en/nexcomic/src/eu/kanade/tachiyomi/extension/en/nexcomic/NexComic.kt:8 |
| src/en/ninehentai | en | 7689490563697355048 |  |  | manual | unresolved_search_request | src/en/ninehentai/src/eu/kanade/tachiyomi/extension/en/ninehentai/NineHentai.kt:9 |
| src/en/ninkocomics | en | 6441436063565688111 |  |  | manual | unresolved_search_request | src/en/ninkocomics/src/eu/kanade/tachiyomi/extension/en/ninkocomics/NinkoComics.kt:10 |
| src/en/nortverse | en | 2836009758311292809 |  |  | manual | unresolved_search_request | src/en/nortverse/src/eu/kanade/tachiyomi/extension/en/nortverse/Nortverse.kt:8 |
| src/en/novelcrow | en | 4344163117450761946 | madara |  | manual | custom_kotlin_override | src/en/novelcrow/src/eu/kanade/tachiyomi/extension/en/novelcrow/NovelCrow.kt:28 |
| src/en/noveldex | en | 7550046916586684998 | vinetheme |  | blocked | native_bitmap_descramble | lib-multisrc/vinetheme/src/eu/kanade/tachiyomi/multisrc/vinetheme/FragmentInterceptor.kt:3 |
| src/en/nuviatoon | en | 9071935154458913856 |  |  | manual | unresolved_search_request | src/en/nuviatoon/src/eu/kanade/tachiyomi/extension/en/nuviatoon/NuviaToon.kt:12 |
| src/en/nuxscans | en | 5854986367394591788 |  |  | manual | custom_interceptor_or_protocol | src/en/nuxscans/src/eu/kanade/tachiyomi/extension/en/nuxscans/NuxScans.kt:7 |
| src/en/nyanukafe | en | 3025454996745441538 | keyoapp | multisrc | passed |  | src/en/nyanukafe |
| src/en/nyxscans | en | 419822582289753882 | iken |  | manual | unsupported_theme | src/en/nyxscans/build.gradle.kts:11 |
| src/en/ocecomic | en | 2461381064825938556 |  |  | blocked | blocked_webview | src/en/ocecomic/src/eu/kanade/tachiyomi/extension/en/ocecomic/OceComic.kt:208 |
| src/en/octopusmanga | en | 2527256034272235453 | madara | multisrc | passed |  | src/en/octopusmanga |
| src/en/oglaf | en | 1725608127916018822 |  |  | manual | unresolved_search_request | src/en/oglaf/src/eu/kanade/tachiyomi/extension/en/oglaf/Oglaf.kt:7 |
| src/en/ohjoysextoy | en | 4502591927177845825 |  |  | manual | unresolved_selectors | src/en/ohjoysextoy/src/eu/kanade/tachiyomi/extension/en/ohjoysextoy/OhJoySexToy.kt:7 |
| src/en/omegascans | en | 1534451209269193504 | heancms | multisrc | passed |  | src/en/omegascans |
| src/en/omoi | en | 8195282477201261072 |  |  | manual | custom_interceptor_or_protocol | src/en/omoi/src/eu/kanade/tachiyomi/extension/en/omoi/Azuki.kt:13 |
| src/en/onemangaco | en | 6314378952940608115 | mangahub |  | manual | requires_session | src/en/onemangaco/src/eu/kanade/tachiyomi/extension/en/onemangaco/OneMangaCo.kt:1 |
| src/en/onemangainfo | en | 1622381620031536307 | mangahub |  | manual | requires_session | src/en/onemangainfo/src/eu/kanade/tachiyomi/extension/en/onemangainfo/OneMangaInfo.kt:1 |
| src/en/onepunchmanonline | en | 897097334505121559 | solomanga | multisrc | passed |  | src/en/onepunchmanonline |
| src/en/onlythebesthentai | en | 5862792365006156918 |  |  | manual | custom_interceptor_or_protocol | src/en/onlythebesthentai/src/eu/kanade/tachiyomi/extension/en/onlythebesthentai/OnlyTheBestHentai.kt:8 |
| src/en/oots | en | 6973362428290892964 |  |  | manual | unresolved_search_request | src/en/oots/src/eu/kanade/tachiyomi/extension/en/oots/OOTS.kt:7 |
| src/en/oppaistream | en | 1938195875614354298 |  | transpiled | passed |  | src/en/oppaistream |
| src/en/orchisasia | en | 4403086215261921832 | madara | multisrc | passed |  | src/en/orchisasia |
| src/en/orionscans | en | 7776050777496310004 | iken |  | manual | unsupported_theme | src/en/orionscans/build.gradle.kts:11 |
| src/en/oriyami | en | 3786594066286839843 |  |  | manual | unresolved_selectors | src/en/oriyami/src/eu/kanade/tachiyomi/extension/en/oriyami/OriYami.kt:7 |
| src/en/otranslations | en | 8863679261776988936 |  |  | manual | unresolved_search_request | src/en/otranslations/src/eu/kanade/tachiyomi/extension/en/otranslations/OTranslations.kt:7 |
| src/en/paradisescans | en | 5928300995303689257 |  |  | manual | unresolved_json_mapping | src/en/paradisescans/src/eu/kanade/tachiyomi/extension/en/paradisescans/ParadiseScans.kt:10 |
| src/en/paritehaber | en | 3740623306758763677 | madara | multisrc | passed |  | src/en/paritehaber |
| src/en/patchfriday | en | 5782663927698937256 |  |  | manual | unresolved_search_request | src/en/patchfriday/src/eu/kanade/tachiyomi/extension/en/patchfriday/PatchFriday.kt:7 |
| src/en/petrotechsociety | en | 20045885295638720 | madara | multisrc | passed |  | src/en/petrotechsociety |
| src/en/philiascans | en | 5404809838386240671 |  |  | blocked | native_bitmap_descramble | src/en/philiascans/src/eu/kanade/tachiyomi/extension/en/philiascans/ImageInterceptor.kt:3 |
| src/en/porncomix | en | 6627320413337959683 |  |  | manual | unresolved_selectors | src/en/porncomix/src/eu/kanade/tachiyomi/extension/en/porncomix/PornComix.kt:7 |
| src/en/pornhwa18 | en | 4714693291518819083 |  |  | manual | unresolved_json_mapping | src/en/pornhwa18/src/eu/kanade/tachiyomi/extension/en/pornhwa18/Pornhwa18.kt:7 |
| src/en/pornhwadbreader | en | 2192193647376309998 |  |  | manual | unresolved_search_request | src/en/pornhwadbreader/src/eu/kanade/tachiyomi/extension/en/pornhwadbreader/PornhwadbReader.kt:7 |
| src/en/pornhwame | en | 4964211766486203362 |  |  | manual | unresolved_search_request | src/en/pornhwame/src/eu/kanade/tachiyomi/extension/en/pornhwame/PornhwaMe.kt:7 |
| src/en/pornhwaz | en | 2311025425739352818 | madara | multisrc | passed |  | src/en/pornhwaz |
| src/en/qiscans | en | 5806040666300479660 | ezmanhwa |  | manual | unsupported_theme | src/en/qiscans/build.gradle.kts:11 |
| src/en/questionablecontent | en | 5564060716297760161 |  |  | manual | custom_interceptor_or_protocol | src/en/questionablecontent/src/eu/kanade/tachiyomi/extension/en/questionablecontent/QuestionableContent.kt:13 |
| src/en/rackus | en | 263040414613624318 | mangathemesia | multisrc | passed |  | src/en/rackus |
| src/en/ragescans | en | 8692263513374836785 | mangathemesia | multisrc | passed |  | src/en/ragescans |
| src/en/randowiz | en | 1502370949450941405 |  |  | manual | unresolved_search_request | src/en/randowiz/src/eu/kanade/tachiyomi/extension/en/randowiz/Randowiz.kt:7 |
| src/en/ravenscans | en | 5160001879976399540 | mangathemesia | multisrc | passed |  | src/en/ravenscans |
| src/en/readattackontitanshingekinokyojinmanga | en | 8930801332831394412 | mangacatalog | multisrc | passed |  | src/en/readattackontitanshingekinokyojinmanga |
| src/en/readberserkmanga | en | 4917014756556380981 | mangacatalog | multisrc | passed |  | src/en/readberserkmanga |
| src/en/readblackclovermangaonline | en | 6485938153129890061 | mangacatalog |  | manual | custom_kotlin_override | src/en/readblackclovermangaonline/src/eu/kanade/tachiyomi/extension/en/readblackclovermangaonline/ReadBlackCloverMangaOnline.kt:23 |
| src/en/readbleachmangaonline | en | 8536242988682411945 | mangacatalog | multisrc | passed |  | src/en/readbleachmangaonline |
| src/en/readbluelockmangaonline | en | 808579735886687031 | mangacatalog | multisrc | passed |  | src/en/readbluelockmangaonline |
| src/en/readchainsawmanmangaonline | en | 6207801235158968822 | mangacatalog | multisrc | passed |  | src/en/readchainsawmanmangaonline |
| src/en/readcomicsonline | en | 7185601298150078890 | mmrcms |  | manual | custom_kotlin_override | src/en/readcomicsonline/src/eu/kanade/tachiyomi/extension/en/readcomicsonline/ReadComicsOnline.kt:54 |
| src/en/readcomicsonlinelol | en | 3920948196044407056 |  |  | manual | unresolved_search_request | src/en/readcomicsonlinelol/src/eu/kanade/tachiyomi/extension/en/readcomicsonlinelol/ReadComicsOnlineLol.kt:7 |
| src/en/readfairytailedenszeromangaonline | en | 1330793582354406642 | mangacatalog | multisrc | passed |  | src/en/readfairytailedenszeromangaonline |
| src/en/readhorimiyaonline | en | 855674716623999161 |  |  | manual | unresolved_search_request | src/en/readhorimiyaonline/src/eu/kanade/tachiyomi/extension/en/readhorimiyaonline/ReadHorimiyaOnline.kt:7 |
| src/en/readichithewitchmangaonline | en | 3152007240050380198 | mangacatalog | multisrc | passed |  | src/en/readichithewitchmangaonline |
| src/en/readjujutsukaisenmangaonline | en | 808850989053853006 | mangacatalog | multisrc | passed |  | src/en/readjujutsukaisenmangaonline |
| src/en/readkagurabachimangaonline | en | 5627354626280682563 | mangacatalog | multisrc | passed |  | src/en/readkagurabachimangaonline |
| src/en/readkingdommangaonline | en | 7952360835727640966 | mangacatalog | multisrc | passed |  | src/en/readkingdommangaonline |
| src/en/readmanga18 | en | 8341261297497729714 | yiimadara | multisrc | passed |  | src/en/readmanga18 |
| src/en/readnanatsunotaizai7deadlysinsmangaonline | en | 3945031984510180731 | mangacatalog | multisrc | passed |  | src/en/readnanatsunotaizai7deadlysinsmangaonline |
| src/en/readonepiecemangaonline | en | 1061544757733451419 | mangacatalog | multisrc | passed |  | src/en/readonepiecemangaonline |
| src/en/readonepunchmanmangaonlinetwo | en | 8254209929759906152 | mangacatalog | multisrc | passed |  | src/en/readonepunchmanmangaonlinetwo |
| src/en/readsakamotodaysmangaonline | en | 9061586347786095111 | mangacatalog | multisrc | passed |  | src/en/readsakamotodaysmangaonline |
| src/en/readsololevelingmangamanhwaonline | en | 1374366734159205648 | mangacatalog | multisrc | passed |  | src/en/readsololevelingmangamanhwaonline |
| src/en/readtokyoghoulretokyoghoulmangaonline | en | 6468833665354206027 | mangacatalog | multisrc | passed |  | src/en/readtokyoghoulretokyoghoulmangaonline |
| src/en/readvagabondmanga | en | 5300358436613908601 |  |  | manual | unresolved_json_mapping | src/en/readvagabondmanga/src/eu/kanade/tachiyomi/extension/en/readvagabondmanga/ReadVagabondManga.kt:7 |
| src/en/reallifecomics | en | 4890735226828164084 |  |  | manual | unresolved_search_request | src/en/reallifecomics/src/eu/kanade/tachiyomi/extension/en/reallifecomics/RealLifeComics.kt:7 |
| src/en/reimanga | en | 5627909338430537186 |  |  | manual | custom_interceptor_or_protocol | src/en/reimanga/src/eu/kanade/tachiyomi/extension/en/reimanga/Reimanga.kt:15 |
| src/en/reinbach | en | 1672989880638806108 |  |  | manual | unresolved_search_request | src/en/reinbach/src/eu/kanade/tachiyomi/extension/en/reinbach/Reinbach.kt:8 |
| src/en/renascans | en | 3447464472094373275 | renascans |  | manual | unsupported_theme | src/en/renascans/build.gradle.kts:9 |
| src/en/revivalscans | en | 6875037148225675112 |  |  | manual | unresolved_search_request | src/en/revivalscans/src/eu/kanade/tachiyomi/extension/en/revivalscans/RevivalScans.kt:10 |
| src/en/rinkocomics | en | 4915548839286527736 |  |  | manual | unresolved_search_request | src/en/rinkocomics/src/eu/kanade/tachiyomi/extension/en/rinkocomics/RinkoComics.kt:14 |
| src/en/ritharscans | en | 8220771912098311271 | keyoapp | multisrc | passed |  | src/en/ritharscans |
| src/en/rizzcomic | en | 3062320139670175675 | mangathemesia |  | manual | custom_kotlin_override | src/en/rizzcomic/src/eu/kanade/tachiyomi/extension/en/rizzcomic/RizzComic.kt:32 |
| src/en/rokaricomics | en | 830150807344972132 | mangathemesia | multisrc | passed |  | src/en/rokaricomics |
| src/en/roliascan | en | 3390167717659783669 | mangataro |  | manual | unsupported_theme | src/en/roliascan/build.gradle.kts:11 |
| src/en/rosesquadscans | en | 5475936177780301452 | madara |  | manual | custom_kotlin_override | src/en/rosesquadscans/src/eu/kanade/tachiyomi/extension/en/rosesquadscans/RoseSquadScans.kt:6 |
| src/en/rubycomics | en | 6792243715659475719 | madara |  | manual | custom_kotlin_override | src/en/rubycomics/src/eu/kanade/tachiyomi/extension/en/rubycomics/RubyComics.kt:38 |
| src/en/rule34comic | en | 5276184613570933378 |  |  | manual | unresolved_search_request | src/en/rule34comic/src/eu/kanade/tachiyomi/extension/en/rule34comic/Rule34Comic.kt:7 |
| src/en/ruridragonmangaonline | en | 2796812439185810666 | solomanga | multisrc | passed |  | src/en/ruridragonmangaonline |
| src/en/s2manga | en | 4870917758913494428 | madara | multisrc | passed |  | src/en/s2manga |
| src/en/sabrinaonline | en | 346019099366213894 |  |  | manual | unresolved_search_request | src/en/sabrinaonline/src/eu/kanade/tachiyomi/extension/en/sabrinaonline/SabrinaOnline.kt:7 |
| src/en/sacachispa | en | 388932303664463452 |  |  | manual | unresolved_search_request | src/en/sacachispa/src/eu/kanade/tachiyomi/extension/en/sacachispa/Sacachispa.kt:12 |
| src/en/sanascans | en | 1931508394363321246 | iken |  | manual | unsupported_theme | src/en/sanascans/build.gradle.kts:11 |
| src/en/saturdaymorningbreakfastcomics | en | 3035799230093482569 |  |  | manual | custom_interceptor_or_protocol | src/en/saturdaymorningbreakfastcomics/src/eu/kanade/tachiyomi/extension/en/saturdaymorningbreakfastcomics/SaturdayMorningBreakfastComics.kt:10 |
| src/en/schalescans | en | 135437514280789093 |  |  | manual | custom_interceptor_or_protocol | src/en/schalescans/src/eu/kanade/tachiyomi/extension/en/schalescans/SchaleScans.kt:10 |
| src/en/schlockmercenary | en | 4705692208637300585 |  |  | manual | unresolved_search_request | src/en/schlockmercenary/src/eu/kanade/tachiyomi/extension/en/schlockmercenary/Schlockmercenary.kt:7 |
| src/en/setsuscans | en | 8546397272954539389 | madara |  | manual | custom_kotlin_override | src/en/setsuscans/src/eu/kanade/tachiyomi/extension/en/setsuscans/SetsuScans.kt:8 |
| src/en/silentquill | en | 3696994059835859589 |  |  | manual | unresolved_search_request | src/en/silentquill/src/eu/kanade/tachiyomi/extension/en/silentquill/SilentQuill.kt:7 |
| src/en/sirenscans | en | 5804710058654490234 | keyoapp | multisrc | passed |  | src/en/sirenscans |
| src/en/sleepytranslations | en | 5756634909776784131 | madara | multisrc | passed |  | src/en/sleepytranslations |
| src/en/snafucomic | en | 5425488988830744299 |  |  | manual | unresolved_search_request | src/en/snafucomic/src/eu/kanade/tachiyomi/extension/en/snafucomic/SnafuComic.kt:8 |
| src/en/solarandsundry | en | 7250486205199627024 |  |  | manual | unresolved_search_request | src/en/solarandsundry/src/eu/kanade/tachiyomi/extension/en/solarandsundry/SolarAndSundry.kt:7 |
| src/en/spyfakku | en | 6202325652827735606 |  |  | blocked | blocked_webview | src/en/spyfakku/src/eu/kanade/tachiyomi/extension/en/spyfakku/AnibusInterceptor.kt:44 |
| src/en/stonescape | en | 5914422711950728870 |  |  | manual | unresolved_search_request | src/en/stonescape/src/eu/kanade/tachiyomi/extension/en/stonescape/StoneScape.kt:7 |
| src/en/sunshinebutterflyscans | en | 9191177608229286435 |  |  | manual | unsupported_crypto_flow | src/en/sunshinebutterflyscans/src/eu/kanade/tachiyomi/extension/en/sunshinebutterflyscans/SunshineButterflyScans.kt:11 |
| src/en/supermega | en | 7900982727014582653 |  |  | manual | unresolved_search_request | src/en/supermega/src/eu/kanade/tachiyomi/extension/en/supermega/Supermega.kt:7 |
| src/en/swordscomic | en | 4098334577101891258 |  |  | manual | unresolved_search_request | src/en/swordscomic/src/eu/kanade/tachiyomi/extension/en/swordscomic/SwordsComic.kt:9 |
| src/en/tailspace | en | 9002977233306000351 |  |  | manual | unresolved_search_request | src/en/tailspace/src/eu/kanade/tachiyomi/extension/en/tailspace/Tailspace.kt:12 |
| src/en/tapastic | en | 5554748812413853237 |  |  | manual | unresolved_selectors | src/en/tapastic/src/eu/kanade/tachiyomi/extension/en/tapastic/Tapastic.kt:14 |
| src/en/tcbscans | en | 1435116756378369709 |  |  | manual | custom_interceptor_or_protocol | src/en/tcbscans/src/eu/kanade/tachiyomi/extension/en/tcbscans/TCBScans.kt:9 |
| src/en/teamshadowi | en | 1326600535134927871 |  |  | manual | unresolved_json_mapping | src/en/teamshadowi/src/eu/kanade/tachiyomi/extension/en/teamshadowi/TeamShadowi.kt:7 |
| src/en/templescan | en | 4210732525216763379 |  |  | blocked | blocked_webview | src/en/templescan/src/eu/kanade/tachiyomi/extension/en/templescan/SitePages.kt:74 |
| src/en/thebeginningaftertheendmangaonline | en | 1751128597475577885 | solomanga | multisrc | passed |  | src/en/thebeginningaftertheendmangaonline |
| src/en/theblank | en | 7950321865966138232 |  |  | manual | custom_interceptor_or_protocol | src/en/theblank/src/eu/kanade/tachiyomi/extension/en/theblank/TheBlank.kt:9 |
| src/en/thedrawplay | en | 4143405086510283343 |  |  | manual | unresolved_search_request | src/en/thedrawplay/src/eu/kanade/tachiyomi/extension/en/thedrawplay/TheDrawPlay.kt:14 |
| src/en/theduckwebcomics | en | 5361143498571709507 |  |  | manual | unresolved_selectors | src/en/theduckwebcomics/src/eu/kanade/tachiyomi/extension/en/theduckwebcomics/TheDuckWebcomics.kt:7 |
| src/en/theexiledheavyknightmangaonline | en | 7393909338134202317 | solomanga | multisrc | passed |  | src/en/theexiledheavyknightmangaonline |
| src/en/thefarside | en | 6675391126259818336 |  |  | blocked | native_bitmap_descramble | src/en/thefarside/src/eu/kanade/tachiyomi/extension/en/thefarside/CaptionInterceptor.kt:3 |
| src/en/thegirlfromrandomchattingmangaonline | en | 7628399752617522749 |  |  | manual | unresolved_search_request | src/en/thegirlfromrandomchattingmangaonline/src/eu/kanade/tachiyomi/extension/en/thegirlfromrandomchattingmangaonline/TheGirlFromRandomChattingMangaOnline.kt:7 |
| src/en/theinterpretationofshadows | en | 1468131582266740666 |  |  | blocked | blocked_webview | src/en/theinterpretationofshadows/src/eu/kanade/tachiyomi/extension/en/theinterpretationofshadows/TheInterpretationOfShadows.kt:107 |
| src/en/thepropertyofhate | en | 7307224992915342074 |  |  | manual | unresolved_search_request | src/en/thepropertyofhate/src/eu/kanade/tachiyomi/extension/en/thepropertyofhate/ThePropertyOfHate.kt:7 |
| src/en/thewanderinginn | en | 6852255829650555639 |  |  | manual | unresolved_search_request | src/en/thewanderinginn/src/eu/kanade/tachiyomi/extension/en/thewanderinginn/TheWanderingInn.kt:11 |
| src/en/thunderscans | en | 2848420679472350044 | mangathemesia | multisrc | passed |  | src/en/thunderscans |
| src/en/tidalscans | en | 1348821725771467890 |  |  | manual | unresolved_search_request | src/en/tidalscans/src/eu/kanade/tachiyomi/extension/en/tidalscans/TidalScans.kt:7 |
| src/en/timelesstoons | en | 9063123408669132087 | keyoapp | multisrc | passed |  | src/en/timelesstoons |
| src/en/tinyview | en | 2631104441524479327 |  |  | manual | unresolved_search_request | src/en/tinyview/src/eu/kanade/tachiyomi/extension/en/tinyview/Tinyview.kt:7 |
| src/en/toongod | en | 2054192099319007885 | madara | multisrc | passed |  | src/en/toongod |
| src/en/toongodcc | en | 339438238793535753 | yiimanga | multisrc | passed |  | src/en/toongodcc |
| src/en/toongrab | en | 2047317004215433863 |  |  | manual | unresolved_json_mapping | src/en/toongrab/src/eu/kanade/tachiyomi/extension/en/toongrab/Toongrab.kt:8 |
| src/en/toonhub | en | 7889116924213609541 |  |  | manual | unresolved_search_request | src/en/toonhub/src/eu/kanade/tachiyomi/extension/en/toonhub/ToonHub.kt:10 |
| src/en/toonily | en | 5190569675461947007 | madara |  | manual | custom_kotlin_override | src/en/toonily/src/eu/kanade/tachiyomi/extension/en/toonily/Toonily.kt:27 |
| src/en/toonilyme | en | 1581110056159285576 | mangak |  | manual | unsupported_theme | src/en/toonilyme/build.gradle.kts:11 |
| src/en/toonizy | en | 5404499323728358840 | madara | multisrc | passed |  | src/en/toonizy |
| src/en/toonkotsu | en | 3504033188132514684 |  |  | blocked | blocked_bitmap_drm | src/en/toonkotsu/src/eu/kanade/tachiyomi/extension/en/toonkotsu/SlicedPageInterceptor.kt:8 |
| src/en/topmanga | en | 2632967212034111831 |  |  | manual | custom_page_logic | src/en/topmanga/src/eu/kanade/tachiyomi/extension/en/topmanga/Topmanga.kt:9 |
| src/en/topmanhua | en | 368848319592333339 | madara | multisrc | passed |  | src/en/topmanhua |
| src/en/topmanhuafan | en | 6293890187960663957 | madara |  | manual | custom_kotlin_override | src/en/topmanhuafan/src/eu/kanade/tachiyomi/extension/en/topmanhuafan/TopManhuaFan.kt:28 |
| src/en/toptoon | en | 1416766587646301049 |  |  | manual | custom_interceptor_or_protocol | src/en/toptoon/src/eu/kanade/tachiyomi/extension/en/toptoon/Toptoon.kt:14 |
| src/en/towerofgodmangaonline | en | 7174981474350393136 | mangacatalog |  | manual | custom_kotlin_override | src/en/towerofgodmangaonline/src/eu/kanade/tachiyomi/extension/en/towerofgodmangaonline/TowerOfGodMangaOnline.kt:39 |
| src/en/transfusions | en | 5319904942713339679 |  |  | manual | unresolved_search_request | src/en/transfusions/src/eu/kanade/tachiyomi/extension/en/transfusions/Transfusions.kt:7 |
| src/en/tritiniascans | en | 6032516943051342273 | madara | multisrc | passed |  | src/en/tritiniascans |
| src/en/tsukicomics | en | 7653942077427390828 |  |  | blocked | native_bitmap_descramble | src/en/tsukicomics/src/eu/kanade/tachiyomi/extension/en/tsukicomics/ImageInterceptor.kt:3 |
| src/en/valirscans | en | 9114028255622294379 | vinetheme |  | blocked | native_bitmap_descramble | lib-multisrc/vinetheme/src/eu/kanade/tachiyomi/multisrc/vinetheme/FragmentInterceptor.kt:3 |
| src/en/vgperson | en | 8735588151075137817 |  |  | manual | unresolved_search_request | src/en/vgperson/src/eu/kanade/tachiyomi/extension/en/vgperson/Vgperson.kt:9 |
| src/en/violetscans | en | 9079184529211162476 | mangathemesia | multisrc | passed |  | src/en/violetscans |
| src/en/visionhaze | en | 3416472212573239071 |  |  | manual | unresolved_search_request | src/en/visionhaze/src/eu/kanade/tachiyomi/extension/en/visionhaze/VisionHaze.kt:7 |
| src/en/vixenlogic | en | 2247457324301240357 |  |  | manual | unresolved_search_request | src/en/vixenlogic/src/eu/kanade/tachiyomi/extension/en/vixenlogic/VixenLogic.kt:7 |
| src/en/vizshonenjump | en | 5065732785260259278 |  |  | blocked | native_bitmap_descramble | src/en/vizshonenjump/src/eu/kanade/tachiyomi/extension/en/vizshonenjump/ImageInterceptor.kt:3 |
| src/en/vizshonenjump | en | 7652472715104061281 |  |  | blocked | native_bitmap_descramble | src/en/vizshonenjump/src/eu/kanade/tachiyomi/extension/en/vizshonenjump/ImageInterceptor.kt:3 |
| src/en/vortexscans | en | 2559570015828016575 | iken |  | manual | unsupported_theme | src/en/vortexscans/build.gradle.kts:12 |
| src/en/voyceme | en | 4815322300278778429 |  |  | manual | custom_interceptor_or_protocol | src/en/voyceme/src/eu/kanade/tachiyomi/extension/en/voyceme/VoyceMe.kt:9 |
| src/en/vyvymanga | en | 6958928548959982041 |  |  | manual | unresolved_selectors | src/en/vyvymanga/src/eu/kanade/tachiyomi/extension/en/vyvymanga/VyvyManga.kt:8 |
| src/en/warforrayuba | en | 9161629559428486377 |  |  | manual | unresolved_search_request | src/en/warforrayuba/src/eu/kanade/tachiyomi/extension/en/warforrayuba/WarForRayuba.kt:13 |
| src/en/wearehunger | en | 58992897252080929 | madara | multisrc | passed |  | src/en/wearehunger |
| src/en/webdexscans | en | 3534396555218651855 |  |  | manual | custom_interceptor_or_protocol | src/en/webdexscans/src/eu/kanade/tachiyomi/extension/en/webdexscans/WebdexScans.kt:10 |
| src/en/webnex | en | 319678837350572744 |  |  | manual | custom_interceptor_or_protocol | src/en/webnex/src/eu/kanade/tachiyomi/extension/en/webnex/Webnex.kt:12 |
| src/en/webnovel | en | 4081135203808920563 |  |  | manual | custom_interceptor_or_protocol | src/en/webnovel/src/eu/kanade/tachiyomi/extension/en/webnovel/WebNovel.kt:9 |
| src/en/webtoonhentai | en | 5114393880070298909 |  |  | manual | unresolved_search_request | src/en/webtoonhentai/src/eu/kanade/tachiyomi/extension/en/webtoonhentai/WebtoonHentai.kt:7 |
| src/en/webtoonlib | en | 2442596821296482388 |  |  | blocked | blocked_bitmap_drm | src/en/webtoonlib/src/eu/kanade/tachiyomi/extension/en/webtoonlib/BubbleInterceptor.kt:11 |
| src/en/webtoonscan | en | 3062846066388633553 | madara | multisrc | passed |  | src/en/webtoonscan |
| src/en/webtoonxyz | en | 6750082404202711318 | madara | multisrc | passed |  | src/en/webtoonxyz |
| src/en/weebcentral | en | 2131019126180322627 |  |  | manual | unresolved_search_request | src/en/weebcentral/src/eu/kanade/tachiyomi/extension/en/weebcentral/WeebCentral.kt:13 |
| src/en/wildtoon | en | 4082152694771839662 | mangathemesia | multisrc | passed |  | src/en/wildtoon |
| src/en/writerscans | en | 561830040001881975 | keyoapp | multisrc | passed |  | src/en/writerscans |
| src/en/xlecx | en | 3691755476092994375 |  |  | manual | custom_interceptor_or_protocol | src/en/xlecx/src/eu/kanade/tachiyomi/extension/en/xlecx/XlecX.kt:7 |
| src/en/xomanga | en | 4986437736966387160 |  |  | manual | unresolved_search_request | src/en/xomanga/src/eu/kanade/tachiyomi/extension/en/xomanga/XoManga.kt:10 |
| src/en/xoxocomics | en | 2385956107618754468 | wpcomics |  | manual | custom_kotlin_override | src/en/xoxocomics/src/eu/kanade/tachiyomi/extension/en/xoxocomics/XoxoComics.kt:33 |
| src/en/xyzcomics | en | 923206914242009120 |  |  | manual | unresolved_search_request | src/en/xyzcomics/src/eu/kanade/tachiyomi/extension/en/xyzcomics/XyzComics.kt:8 |
| src/en/yakshacomics | en | 4871612284225100668 | madara |  | manual | custom_kotlin_override | src/en/yakshacomics/src/eu/kanade/tachiyomi/extension/en/yakshacomics/YakshaComics.kt:9 |
| src/en/yaoihub | en | 6718273076571980404 |  |  | manual | unresolved_json_mapping | src/en/yaoihub/src/eu/kanade/tachiyomi/extension/en/yaoihub/Yaoihub.kt:8 |
| src/en/yaoiscan | en | 4439807782838127935 | madara | multisrc | passed |  | src/en/yaoiscan |
| src/en/yaoiscanme | en | 2975409305226490397 | yiimanga | multisrc | passed |  | src/en/yaoiscanme |
| src/en/yiffcomics | en | 8728786976342675797 |  |  | manual | unresolved_search_request | src/en/yiffcomics/src/eu/kanade/tachiyomi/extension/en/yiffcomics/YiffComics.kt:7 |
| src/en/yurivan | en | 2396200775010426393 |  |  | manual | unresolved_search_request | src/en/yurivan/src/eu/kanade/tachiyomi/extension/en/yurivan/Yurivan.kt:8 |
| src/en/zazamanga | en | 1264036757248780997 | madara |  | manual | custom_kotlin_override | src/en/zazamanga/src/eu/kanade/tachiyomi/extension/en/zazamanga/Zazamanga.kt:47 |
| src/en/zinmangaart | en | 6258158339369741215 | zinmangaart | multisrc | passed |  | src/en/zinmangaart |
| src/en/zinmanganet | en | 1987105317893699901 | zinmangaart | multisrc | passed |  | src/en/zinmanganet |
| src/en/zipcomic | en | 5701332871722346370 |  |  | manual | unresolved_search_request | src/en/zipcomic/src/eu/kanade/tachiyomi/extension/en/zipcomic/ZipComic.kt:7 |
| src/es/aedex | es | 4334604114708629478 | catharsis |  | blocked | native_bitmap_descramble | src/es/aedex/src/eu/kanade/tachiyomi/extension/es/aedex/ImageInterceptor.kt:3 |
| src/es/akaya | es | 670820877691078900 |  |  | manual | custom_interceptor_or_protocol | src/es/akaya/src/eu/kanade/tachiyomi/extension/es/akaya/Akaya.kt:10 |
| src/es/animebbg | es | 6594879625133134594 |  |  | manual | unresolved_search_request | src/es/animebbg/src/eu/kanade/tachiyomi/extension/es/animebbg/AnimeBbg.kt:8 |
| src/es/anzmanga | es | 7374498796507972405 | mmrcms |  | manual | custom_kotlin_override | src/es/anzmanga/src/eu/kanade/tachiyomi/extension/es/anzmanga/AnzManga.kt:16 |
| src/es/apollcomics | es | 3044113561993269522 | madara | multisrc | passed |  | src/es/apollcomics |
| src/es/aquellosquetraducen | es | 3614780911323505101 |  |  | manual | custom_interceptor_or_protocol | src/es/aquellosquetraducen/src/eu/kanade/tachiyomi/extension/es/aquellosquetraducen/AquellosQueTraducen.kt:10 |
| src/es/asialotus | es | 3655128076360662290 | mangathemesia | multisrc | passed |  | src/es/asialotus |
| src/es/barmanga | es | 404674447362480247 | madara |  | manual | custom_kotlin_override | src/es/barmanga/src/eu/kanade/tachiyomi/extension/es/barmanga/BarManga.kt:21 |
| src/es/begatranslation | es | 6757330205319558057 | madara | multisrc | passed |  | src/es/begatranslation |
| src/es/bloomscans | es | 2598725055968738551 | mangathemesia |  | manual | custom_kotlin_override | src/es/bloomscans/src/eu/kanade/tachiyomi/extension/es/bloomscans/Bloomscans.kt:17 |
| src/es/bokugentranslation | es | 1598762687295904337 | mangathemesia | multisrc | passed |  | src/es/bokugentranslation |
| src/es/bymichiscan | es | 4436777272781358384 | mangathemesia | multisrc | passed |  | src/es/bymichiscan |
| src/es/catharsisworld | es | 2240276887816651754 | catharsis |  | blocked | native_bitmap_descramble | src/es/catharsisworld/src/eu/kanade/tachiyomi/extension/es/catharsisworld/PageImage.kt:3 |
| src/es/catmanhwas | es | 360108012210956342 |  |  | blocked | blocked_webview | src/es/catmanhwas/src/eu/kanade/tachiyomi/extension/es/catmanhwas/Catoons.kt:189 |
| src/es/celestialmoon | es | 7771256386177960897 |  |  | manual | custom_interceptor_or_protocol | src/es/celestialmoon/src/eu/kanade/tachiyomi/extension/es/celestialmoon/CelestialMoon.kt:9 |
| src/es/cerberusseries | es | 1814471239661920836 | mangathemesia | multisrc | passed |  | src/es/cerberusseries |
| src/es/chochox | es | 1434289653753200808 | vercomics | multisrc | passed |  | src/es/chochox |
| src/es/codearc | es | 5491278213927672737 |  |  | manual | custom_interceptor_or_protocol | src/es/codearc/src/eu/kanade/tachiyomi/extension/es/codearc/CodeArc.kt:7 |
| src/es/colorcitoscan | es | 1261665235729689526 |  |  | manual | unresolved_search_request | src/es/colorcitoscan/src/eu/kanade/tachiyomi/extension/es/colorcitoscan/ColorcitoScan.kt:9 |
| src/es/colorcitoscan | es | 4591173925927777888 |  |  | manual | unresolved_search_request | src/es/colorcitoscan/src/eu/kanade/tachiyomi/extension/es/colorcitoscan/ColorcitoScan.kt:9 |
| src/es/comics18 | es | 264249399620309998 |  |  | manual | unresolved_search_request | src/es/comics18/src/eu/kanade/tachiyomi/extension/es/comics18/Comics18.kt:7 |
| src/es/darkroomfansub | es | 2769673412724723872 | zeistmanga | multisrc | passed |  | src/es/darkroomfansub |
| src/es/datgarscanlation | es | 1626637101814976364 | zeistmanga | multisrc | passed |  | src/es/datgarscanlation |
| src/es/doujinhentai | es | 3895171315878328595 |  |  | manual | custom_page_logic | src/es/doujinhentai/src/eu/kanade/tachiyomi/extension/es/doujinhentai/DoujinHentai.kt:8 |
| src/es/doujinshell | es | 7008709488397053596 | madara |  | manual | custom_kotlin_override | src/es/doujinshell/src/eu/kanade/tachiyomi/extension/es/doujinshell/DoujinsHell.kt:25 |
| src/es/dragontranslationorg | es | 4647982373411241498 | madara |  | manual | custom_kotlin_override | src/es/dragontranslationorg/src/eu/kanade/tachiyomi/extension/es/dragontranslationorg/DragonTranslationOrg.kt:57 |
| src/es/dynasty | es | 1788469981763672104 |  |  | manual | unresolved_search_request | src/es/dynasty/src/eu/kanade/tachiyomi/extension/es/dynasty/Dynasty.kt:7 |
| src/es/echomanga | es | 4332382897675987693 |  |  | blocked | blocked_webview | src/es/echomanga/src/eu/kanade/tachiyomi/extension/es/echomanga/EchoManga.kt:93 |
| src/es/elvosque | es | 6840774852905014341 |  |  | manual | unresolved_search_request | src/es/elvosque/src/eu/kanade/tachiyomi/extension/es/elvosque/ElVosque.kt:7 |
| src/es/emperorscan | es | 4562754350961964148 | imperiomanhwa |  | blocked | blocked_webview | lib-multisrc/imperiomanhwa/src/eu/kanade/tachiyomi/multisrc/imperiomanhwa/ImperioManhwa.kt:204 |
| src/es/enchiladascan | es | 8884198347282365114 |  |  | manual | unresolved_search_request | src/es/enchiladascan/src/eu/kanade/tachiyomi/extension/es/enchiladascan/EnchiladaScan.kt:7 |
| src/es/eternalmangas | es | 5749284484000945259 |  |  | manual | unresolved_selectors | src/es/eternalmangas/src/eu/kanade/tachiyomi/extension/es/eternalmangas/EternalMangas.kt:7 |
| src/es/fokascans | es | 3533678542470353642 |  |  | manual | unresolved_search_request | src/es/fokascans/src/eu/kanade/tachiyomi/extension/es/fokascans/FokaScans.kt:7 |
| src/es/gcomics | es | 8954715702841677442 |  |  | manual | unresolved_search_request | src/es/gcomics/src/eu/kanade/tachiyomi/extension/es/gcomics/Gcomics.kt:7 |
| src/es/hadesnofansub | es | 8311505150576608267 | madara | multisrc | passed |  | src/es/hadesnofansub |
| src/es/heavenmanga | es | 1872740333369520717 |  |  | manual | unresolved_selectors | src/es/heavenmanga/src/eu/kanade/tachiyomi/extension/es/heavenmanga/HeavenManga.kt:8 |
| src/es/hentaimode | es | 5208759847357095642 |  |  | manual | unresolved_selectors | src/es/hentaimode/src/eu/kanade/tachiyomi/extension/es/hentaimode/HentaiMode.kt:8 |
| src/es/hibonblscanlation | es | 6836697941845374072 | zeistmanga |  | manual | custom_kotlin_override | src/es/hibonblscanlation/src/eu/kanade/tachiyomi/extension/es/hibonblscanlation/HibonBlScanlation.kt:64 |
| src/es/hmanga | es | 6583644309098281299 |  |  | manual | unresolved_search_request | src/es/hmanga/src/eu/kanade/tachiyomi/extension/es/hmanga/HManga.kt:7 |
| src/es/homocdrs | es | 4240915782000403343 |  |  | manual | custom_interceptor_or_protocol | src/es/homocdrs/src/eu/kanade/tachiyomi/extension/es/homocdrs/HOMOcdrs.kt:9 |
| src/es/houseofotakus | es | 1968531533450563052 | madara | multisrc | passed |  | src/es/houseofotakus |
| src/es/ichijou | es | 969093245723045798 |  |  | manual | custom_interceptor_or_protocol | src/es/ichijou/src/eu/kanade/tachiyomi/extension/es/ichijou/Ichijou.kt:8 |
| src/es/ikigaimangas | es | 7749406396573482811 |  |  | blocked | blocked_webview | src/es/ikigaimangas/src/eu/kanade/tachiyomi/extension/es/ikigaimangas/IkigaiMangas.kt:274 |
| src/es/ikuhentai | es | 7567013997438852760 |  | transpiled | passed |  | src/es/ikuhentai |
| src/es/inmanga | es | 6963106975536326424 |  |  | manual | custom_post_body | src/es/inmanga/src/eu/kanade/tachiyomi/extension/es/inmanga/InManga.kt:8 |
| src/es/inmortalscan | es | 8879875375160764811 | madara | multisrc | passed |  | src/es/inmortalscan |
| src/es/insanosscan | es | 4982291187322723927 |  |  | manual | unresolved_search_request | src/es/insanosscan/src/eu/kanade/tachiyomi/extension/es/insanosscan/InsanosScan.kt:10 |
| src/es/inventariooculto | es | 609477585841458199 | madara | multisrc | passed |  | src/es/inventariooculto |
| src/es/jabrascan | es | 7834765587341972487 |  |  | blocked | native_bitmap_descramble | src/es/jabrascan/src/eu/kanade/tachiyomi/extension/es/jabrascan/JabraScan.kt:3 |
| src/es/jeazscans | es | 8103409233756077332 |  |  | manual | unresolved_selectors | src/es/jeazscans/src/eu/kanade/tachiyomi/extension/es/jeazscans/JeazScans.kt:9 |
| src/es/jentranslation | es | 6637675624589915581 | zeistmanga |  | manual | custom_kotlin_override | src/es/jentranslation/src/eu/kanade/tachiyomi/extension/es/jentranslation/JenTranslation.kt:81 |
| src/es/kazokuden | es | 475788948976592183 | madara | multisrc | passed |  | src/es/kazokuden |
| src/es/kokkokuteiscankt | es | 2159936368130445305 | zeistmanga | multisrc | passed |  | src/es/kokkokuteiscankt |
| src/es/komiwa | es | 62756090386045468 |  |  | blocked | blocked_webview | src/es/komiwa/src/eu/kanade/tachiyomi/extension/es/komiwa/Komiwa.kt:156 |
| src/es/kumanga | es | 5818858964600650549 |  |  | blocked | blocked_webview | src/es/kumanga/src/eu/kanade/tachiyomi/extension/es/kumanga/Kumanga.kt:172 |
| src/es/lectorasteria | es | 698506559036250327 | moonlighttl |  | manual | unsupported_theme | src/es/lectorasteria/build.gradle.kts:11 |
| src/es/lectorjpg | es | 4439526602175493484 |  |  | manual | unresolved_search_request | src/es/lectorjpg/src/eu/kanade/tachiyomi/extension/es/lectorjpg/LectorJpg.kt:9 |
| src/es/lectormangalat | es | 7178038133263703638 |  |  | manual | unresolved_search_request | src/es/lectormangalat/src/eu/kanade/tachiyomi/extension/es/lectormangalat/LectorMangaLat.kt:9 |
| src/es/lectormonline | es | 4234224579308349686 |  |  | manual | unresolved_search_request | src/es/lectormonline/src/eu/kanade/tachiyomi/extension/es/lectormonline/MangoLibreria.kt:7 |
| src/es/lectortmoonlineunoriginal | es | 5421672499331648652 |  |  | manual | unresolved_search_request | src/es/lectortmoonlineunoriginal/src/eu/kanade/tachiyomi/extension/es/lectortmoonlineunoriginal/LectorTmoOnlineUnoriginal.kt:7 |
| src/es/lectortmounoriginal | es | 7092791175237698168 |  |  | manual | unresolved_search_request | src/es/lectortmounoriginal/src/eu/kanade/tachiyomi/extension/es/lectortmounoriginal/LectorTmoUnoriginal.kt:10 |
| src/es/lectorxd | es | 4078570629457850125 |  |  | manual | unresolved_search_request | src/es/lectorxd/src/eu/kanade/tachiyomi/extension/es/lectorxd/LectorXd.kt:8 |
| src/es/leercapitulo | es | 5621901596522308538 |  | transpiled | passed |  | src/es/leercapitulo |
| src/es/leermangaesp | es | 8196066207928937350 |  |  | manual | unresolved_search_request | src/es/leermangaesp/src/eu/kanade/tachiyomi/extension/es/leermangaesp/LeerMangaEsp.kt:8 |
| src/es/leermanhwas | es | 8701445043633550960 | yiimanga | multisrc | passed |  | src/es/leermanhwas |
| src/es/lhentaiunoriginal | es | 6809619983940497141 |  |  | manual | unresolved_selectors | src/es/lhentaiunoriginal/src/eu/kanade/tachiyomi/extension/es/lhentaiunoriginal/LHentaiUnoriginal.kt:7 |
| src/es/lmtoonline | es | 7732736838916328250 |  |  | manual | unresolved_search_request | src/es/lmtoonline/src/eu/kanade/tachiyomi/extension/es/lmtoonline/NanaseProject.kt:7 |
| src/es/locorabiazine | es | 1864828683788496159 |  |  | manual | unresolved_search_request | src/es/locorabiazine/src/eu/kanade/tachiyomi/extension/es/locorabiazine/LocoRabiaZine.kt:7 |
| src/es/lolivault | es | 1420213267345607410 | foolslide | multisrc | passed |  | src/es/lolivault |
| src/es/mangacrab | es | 6167683270485370369 |  |  | manual | unresolved_search_request | src/es/mangacrab/src/eu/kanade/tachiyomi/extension/es/mangacrab/MangaCrab.kt:11 |
| src/es/mangako | es | 3063929815351969628 |  |  | manual | unresolved_search_request | src/es/mangako/src/eu/kanade/tachiyomi/extension/es/mangako/MangaKo.kt:8 |
| src/es/mangamx | es | 2202687009511923782 |  |  | manual | unresolved_search_request | src/es/mangamx/src/eu/kanade/tachiyomi/extension/es/mangamx/MangaOni.kt:12 |
| src/es/mangashiina | es | 711368877221654433 |  |  | manual | unresolved_search_request | src/es/mangashiina/src/eu/kanade/tachiyomi/extension/es/mangashiina/MangaMukai.kt:9 |
| src/es/mangasin | es | 3344386250058668105 | mmrcms |  | manual | unsupported_crypto_flow | src/es/mangasin/src/eu/kanade/tachiyomi/extension/es/mangasin/Dto.kt:1 |
| src/es/mangasnosekai | es | 829053423099062956 | madara |  | manual | custom_kotlin_override | src/es/mangasnosekai/src/eu/kanade/tachiyomi/extension/es/mangasnosekai/MangasNoSekai.kt:75 |
| src/es/mangatv | es | 7214040353404261084 | mangathemesia |  | manual | unsupported_crypto_flow | src/es/mangatv/src/eu/kanade/tachiyomi/extension/es/mangatv/MangaTV.kt:1 |
| src/es/mangavault | es | 568182773829502484 |  |  | manual | unresolved_search_request | src/es/mangavault/src/eu/kanade/tachiyomi/extension/es/mangavault/MangaVault.kt:7 |
| src/es/manhwalatino | es | 3548601371328353875 | madara |  | manual | custom_kotlin_override | src/es/manhwalatino/src/eu/kanade/tachiyomi/extension/es/manhwalatino/ManhwaLatino.kt:14 |
| src/es/manhwaonline | es | 5414998368888208528 |  | transpiled | passed |  | src/es/manhwaonline |
| src/es/manhwashot | es | 6396464356141656797 |  |  | manual | custom_interceptor_or_protocol | src/es/manhwashot/src/eu/kanade/tachiyomi/extension/es/manhwashot/ManhwaShot.kt:10 |
| src/es/manhwaweb | es | 5943212552955476721 |  |  | manual | unresolved_json_mapping | src/es/manhwaweb/src/eu/kanade/tachiyomi/extension/es/manhwaweb/ManhwaWeb.kt:8 |
| src/es/mantrazscan | es | 7172992930543738693 |  |  | manual | unresolved_search_request | src/es/mantrazscan/src/eu/kanade/tachiyomi/extension/es/mantrazscan/MantrazScan.kt:8 |
| src/es/marmota | es | 5937472249278743372 | madara | multisrc | passed |  | src/es/marmota |
| src/es/megabanana | es | 8432185452115232481 |  |  | manual | unresolved_search_request | src/es/megabanana/src/eu/kanade/tachiyomi/extension/es/megabanana/MegaBanana.kt:9 |
| src/es/melapelacomics | es | 7735812434824910750 |  |  | manual | unresolved_search_request | src/es/melapelacomics/src/eu/kanade/tachiyomi/extension/es/melapelacomics/MelapelaComics.kt:7 |
| src/es/menudofansub | es | 3505996597464989970 | foolslide | multisrc | passed |  | src/es/menudofansub |
| src/es/mhscans | es | 9008444898589746680 |  |  | manual | unresolved_search_request | src/es/mhscans/src/eu/kanade/tachiyomi/extension/es/mhscans/MHScans.kt:8 |
| src/es/minuscreators | es | 7733585535206507786 |  |  | manual | unresolved_search_request | src/es/minuscreators/src/eu/kanade/tachiyomi/extension/es/minuscreators/MinusCreators.kt:8 |
| src/es/monopolyscan | es | 5862188113261788590 | madara | multisrc | passed |  | src/es/monopolyscan |
| src/es/mundomanhwa | es | 7121772696835562045 | madara | multisrc | passed |  | src/es/mundomanhwa |
| src/es/nartag | es | 2973017642163731007 |  |  | manual | custom_interceptor_or_protocol | src/es/nartag/src/eu/kanade/tachiyomi/extension/es/nartag/Rncalation.kt:12 |
| src/es/nekoscans | es | 8396340084333456288 | mangathemesia | multisrc | passed |  | src/es/nekoscans |
| src/es/nexusscanlation | es | 4086183896761281232 |  |  | blocked | native_bitmap_descramble | src/es/nexusscanlation/src/eu/kanade/tachiyomi/extension/es/nexusscanlation/ImageInterceptor.kt:3 |
| src/es/noranofansub | es | 7799054035626535709 | foolslide | multisrc | passed |  | src/es/noranofansub |
| src/es/novelaschafas | es | 2856728344376003939 |  |  | manual | unresolved_search_request | src/es/novelaschafas/src/eu/kanade/tachiyomi/extension/es/novelaschafas/NovelasChafas.kt:7 |
| src/es/olympusscanlation | es | 1596411039134168890 |  |  | manual | unresolved_search_request | src/es/olympusscanlation/src/eu/kanade/tachiyomi/extension/es/olympusscanlation/OlympusScanlation.kt:8 |
| src/es/omniscientscan | es | 8770470826842748123 |  |  | manual | unresolved_search_request | src/es/omniscientscan/src/eu/kanade/tachiyomi/extension/es/omniscientscan/OmniscientScan.kt:7 |
| src/es/onfmangas | es | 438553037668091848 |  |  | blocked | blocked_dynamic_js | src/es/onfmangas/src/eu/kanade/tachiyomi/extension/es/onfmangas/OnfMangas.kt:95 |
| src/es/orckumangas | es | 1548462712480376358 |  |  | manual | unresolved_selectors | src/es/orckumangas/src/eu/kanade/tachiyomi/extension/es/orckumangas/OrckuMangas.kt:9 |
| src/es/platinumlilyscan | es | 5939158356306781713 |  |  | manual | unresolved_search_request | src/es/platinumlilyscan/src/eu/kanade/tachiyomi/extension/es/platinumlilyscan/PlatinumLilyScan.kt:7 |
| src/es/plottwistnofansub | es | 6935004473807791201 |  |  | manual | unresolved_search_request | src/es/plottwistnofansub/src/eu/kanade/tachiyomi/extension/es/plottwistnofansub/PlotTwistNoFansub.kt:8 |
| src/es/pzykosis666hfansub | es | 6241339222563280170 | foolslide | multisrc | passed |  | src/es/pzykosis666hfansub |
| src/es/ragnarokscanlation | es | 1348827658894665970 | madara | multisrc | passed |  | src/es/ragnarokscanlation |
| src/es/ragnascans | es | 6003330990591348231 |  |  | manual | unresolved_search_request | src/es/ragnascans/src/eu/kanade/tachiyomi/extension/es/ragnascans/RagnaScans.kt:10 |
| src/es/rakuentranslations | es | 1527666187989988991 | mangathemesia | multisrc | passed |  | src/es/rakuentranslations |
| src/es/ranoa | es | 2991182735828713279 |  |  | manual | unresolved_search_request | src/es/ranoa/src/eu/kanade/tachiyomi/extension/es/ranoa/Ranoa.kt:7 |
| src/es/ravenmanga | es | 698913079501532785 |  |  | manual | unresolved_search_request | src/es/ravenmanga/src/eu/kanade/tachiyomi/extension/es/ravenmanga/RavenManga.kt:10 |
| src/es/reizucomics | es | 1524441003627325028 |  |  | manual | custom_interceptor_or_protocol | src/es/reizucomics/src/eu/kanade/tachiyomi/extension/es/reizucomics/ReizuComics.kt:8 |
| src/es/richtoscan | es | 1245067583654716116 | madara | multisrc | passed |  | src/es/richtoscan |
| src/es/ritto | es | 4499871760055077217 |  |  | manual | unresolved_search_request | src/es/ritto/src/eu/kanade/tachiyomi/extension/es/ritto/Ritto.kt:7 |
| src/es/shadowmanga | es | 5649269152264667286 |  |  | manual | custom_interceptor_or_protocol | src/es/shadowmanga/src/eu/kanade/tachiyomi/extension/es/shadowmanga/ShadowManga.kt:11 |
| src/es/shadowmanga | es | 1340622632921674920 |  |  | manual | custom_interceptor_or_protocol | src/es/shadowmanga/src/eu/kanade/tachiyomi/extension/es/shadowmanga/ShadowManga.kt:11 |
| src/es/shonensemanal | es | 5653520993306857191 |  |  | manual | unresolved_search_request | src/es/shonensemanal/src/eu/kanade/tachiyomi/extension/es/shonensemanal/ShonenSemanal.kt:8 |
| src/es/sinergiasincontrol | es | 1386799750012022728 |  |  | manual | unresolved_search_request | src/es/sinergiasincontrol/src/eu/kanade/tachiyomi/extension/es/sinergiasincontrol/SinergiaSinControl.kt:7 |
| src/es/skymangas | es | 4603660728091602676 |  |  | manual | custom_interceptor_or_protocol | src/es/skymangas/src/eu/kanade/tachiyomi/extension/es/skymangas/SkyMangas.kt:8 |
| src/es/spicyscan | es | 2665002677795338092 |  |  | manual | unresolved_json_mapping | src/es/spicyscan/src/eu/kanade/tachiyomi/extension/es/spicyscan/SpicyScan.kt:9 |
| src/es/spnmanga | es | 8680653475935544022 |  |  | manual | unresolved_search_request | src/es/spnmanga/src/eu/kanade/tachiyomi/extension/es/spnmanga/SpnManga.kt:7 |
| src/es/submanhwa | es | 1136717301008230074 |  |  | manual | unresolved_search_request | src/es/submanhwa/src/eu/kanade/tachiyomi/extension/es/submanhwa/Submanhwa.kt:7 |
| src/es/taurusfansub | es | 5157867187592331768 | madara | multisrc | passed |  | src/es/taurusfansub |
| src/es/tenkaiscan | es | 5992780069311625546 |  |  | blocked | native_bitmap_descramble | src/es/tenkaiscan/src/eu/kanade/tachiyomi/extension/es/tenkaiscan/FalcoScan.kt:3 |
| src/es/tmohentaiunoriginal | es | 6465093267346907024 |  |  | manual | unresolved_search_request | src/es/tmohentaiunoriginal/src/eu/kanade/tachiyomi/extension/es/tmohentaiunoriginal/TMOHentaiUnoriginal.kt:8 |
| src/es/tmomanhwa | es | 6910135245684799124 | yiimanga | multisrc | passed |  | src/es/tmomanhwa |
| src/es/toones | es | 5035285034268559598 | madara | multisrc | passed |  | src/es/toones |
| src/es/topcomicporno | es | 6716313068102878996 | madara | multisrc | passed |  | src/es/topcomicporno |
| src/es/topcomicpornonet | es | 6831269326708750162 | madara | multisrc | passed |  | src/es/topcomicpornonet |
| src/es/traduccionesmoonlight | es | 4349338377187141550 | moonlighttl |  | manual | unsupported_theme | src/es/traduccionesmoonlight/build.gradle.kts:11 |
| src/es/uchuujinprojects | es | 3953107753690791431 | mangathemesia | multisrc | passed |  | src/es/uchuujinprojects |
| src/es/undertranslations | es | 6130972683394103021 | mangathemesia | multisrc | passed |  | src/es/undertranslations |
| src/es/vcpvmp | es | 8472215287946707583 | vercomics | multisrc | passed |  | src/es/vcpvmp |
| src/es/vcpvmp | es | 5709472190651245206 | vercomics | multisrc | passed |  | src/es/vcpvmp |
| src/es/vermanhwas | es | 4150746388640244220 | madara | multisrc | passed |  | src/es/vermanhwas |
| src/es/visormangaunoriginal | es | 1691961809877311097 |  | transpiled | passed |  | src/es/visormangaunoriginal |
| src/es/yupmanga | es | 4437245120973625796 |  |  | blocked | blocked_webview | src/es/yupmanga/src/eu/kanade/tachiyomi/extension/es/yupmanga/Yupmanga.kt:262 |
| src/es/yuriisland | es | 2221155126394885393 |  |  | manual | custom_interceptor_or_protocol | src/es/yuriisland/src/eu/kanade/tachiyomi/extension/es/yuriisland/YuriIsland.kt:7 |
| src/es/yurionline | es | 3410370616110029377 | madara | multisrc | passed |  | src/es/yurionline |
| src/es/zonatmoorgunoriginal | es | 7391754027638645731 |  |  | manual | unresolved_json_mapping | src/es/zonatmoorgunoriginal/src/eu/kanade/tachiyomi/extension/es/zonatmoorgunoriginal/ZonaTmoOrgUnoriginal.kt:8 |
| src/es/zonatmoto | es | 1900395790630760038 |  |  | manual | unresolved_search_request | src/es/zonatmoto/src/eu/kanade/tachiyomi/extension/es/zonatmoto/ZonatmoTo.kt:7 |
| src/fr/animesama | fr | 5104384223103778991 |  |  | manual | unresolved_selectors | src/fr/animesama/src/eu/kanade/tachiyomi/extension/fr/animesama/AnimeSama.kt:7 |
| src/fr/aniverse | fr | 4821794959228633650 |  |  | manual | unresolved_search_request | src/fr/aniverse/src/eu/kanade/tachiyomi/extension/fr/aniverse/Aniverse.kt:7 |
| src/fr/aralosbd | fr | 7086384324753337104 |  |  | manual | unresolved_search_request | src/fr/aralosbd/src/eu/kanade/tachiyomi/extension/fr/aralosbd/AralosBD.kt:7 |
| src/fr/astralmanga | fr | 8815089098147858609 |  |  | manual | unresolved_json_mapping | src/fr/astralmanga/src/eu/kanade/tachiyomi/extension/fr/astralmanga/AstralManga.kt:7 |
| src/fr/banchanscan | fr | 8593333389489308586 |  |  | manual | unresolved_search_request | src/fr/banchanscan/src/eu/kanade/tachiyomi/extension/fr/banchanscan/BanchanScan.kt:7 |
| src/fr/bdplus | fr | 316968276877762203 |  |  | manual | unresolved_search_request | src/fr/bdplus/src/eu/kanade/tachiyomi/extension/fr/bdplus/BDplus.kt:7 |
| src/fr/bigsolo | fr | 4410528266393104437 |  |  | manual | unresolved_search_request | src/fr/bigsolo/src/eu/kanade/tachiyomi/extension/fr/bigsolo/BigSolo.kt:7 |
| src/fr/blackarmy | fr | 4414995737762266563 |  |  | manual | unresolved_search_request | src/fr/blackarmy/src/eu/kanade/tachiyomi/extension/fr/blackarmy/BlackArmy.kt:11 |
| src/fr/blossomscans | fr | 5819845963401393451 | blossomscans |  | manual | unsupported_theme | src/fr/blossomscans/build.gradle.kts:9 |
| src/fr/bluesolo | fr | 2095949455655924623 | pizzareader | multisrc | passed |  | src/fr/bluesolo |
| src/fr/chaostrad | fr | 7263540291758019148 |  |  | manual | unresolved_search_request | src/fr/chaostrad/src/eu/kanade/tachiyomi/extension/fr/chaostrad/ChaosTrad.kt:7 |
| src/fr/comicstracker | fr | 7468849851372889790 |  |  | manual | unresolved_selectors | src/fr/comicstracker/src/eu/kanade/tachiyomi/extension/fr/comicstracker/ComicsTracker.kt:8 |
| src/fr/crunchyscanunoriginal | fr | 5122789490740525400 | crunchyscanst | multisrc | passed |  | src/fr/crunchyscanunoriginal |
| src/fr/dassouscan | fr | 7036720639283559699 |  | transpiled | passed |  | src/fr/dassouscan |
| src/fr/epsilonscan | fr | 2577248042661857530 | pam |  | blocked | native_bitmap_descramble | lib-multisrc/pam/src/eu/kanade/tachiyomi/multisrc/pam/ChapterCapture.kt:3 |
| src/fr/fmteam | fr | 7699632518084274667 | pizzareader | multisrc | passed |  | src/fr/fmteam |
| src/fr/furyosquad | fr | 267710359229814456 |  |  | manual | unresolved_search_request | src/fr/furyosquad/src/eu/kanade/tachiyomi/extension/fr/furyosquad/FuryoSquad.kt:8 |
| src/fr/hanabook | fr | 4125236041054867131 |  |  | manual | custom_interceptor_or_protocol | src/fr/hanabook/src/eu/kanade/tachiyomi/extension/fr/hanabook/HanaBook.kt:13 |
| src/fr/hentaiorigines | fr | 3875672872924535086 | origines |  | manual | unsupported_theme | src/fr/hentaiorigines/build.gradle.kts:11 |
| src/fr/hentaiscanreader | fr | 8376548397716758785 | scanreader |  | manual | unsupported_theme | src/fr/hentaiscanreader/build.gradle.kts:11 |
| src/fr/hentaiscantrad | fr | 6747208512135394944 | madara |  | manual | custom_kotlin_override | src/fr/hentaiscantrad/src/eu/kanade/tachiyomi/extension/fr/hentaiscantrad/HentaiScantrad.kt:23 |
| src/fr/hentaizone | fr | 4897336575284771091 | madara | multisrc | passed |  | src/fr/hentaizone |
| src/fr/hentaizonebeta | fr | 7049266890592812453 |  |  | manual | unresolved_search_request | src/fr/hentaizonebeta/src/eu/kanade/tachiyomi/extension/fr/hentaizonebeta/HentaiZoneBeta.kt:7 |
| src/fr/hotmanga | fr | 1831678223662271773 | komiko |  | manual | unsupported_theme | src/fr/hotmanga/build.gradle.kts:9 |
| src/fr/japscan | fr | 11 |  |  | blocked | blocked_webview | src/fr/japscan/src/eu/kanade/tachiyomi/extension/fr/japscan/Japscan.kt:306 |
| src/fr/japscanst | fr | 2127827634006152242 | crunchyscanst | multisrc | passed |  | src/fr/japscanst |
| src/fr/kanakonohast | fr | 6030692432959164519 | crunchyscanst | multisrc | passed |  | src/fr/kanakonohast |
| src/fr/komiko | fr | 7861579738676845652 | komiko |  | manual | unsupported_theme | src/fr/komiko/build.gradle.kts:9 |
| src/fr/lanortrad | fr | 6624592926208705847 |  |  | manual | unresolved_search_request | src/fr/lanortrad/src/main/kotlin/eu/kanade/tachiyomi/extension/fr/lanortrad/LanorTrad.kt:7 |
| src/fr/lelmanga | fr | 8647761747185981431 | mangathemesia | multisrc | passed |  | src/fr/lelmanga |
| src/fr/lelscanvf | fr | 4874205281198767614 | fuzzydoodle |  | manual | unsupported_theme | src/fr/lelscanvf/build.gradle.kts:11 |
| src/fr/lesporoiniens | fr | 7783284177278678538 |  |  | manual | custom_interceptor_or_protocol | src/fr/lesporoiniens/src/eu/kanade/tachiyomi/extension/fr/lesporoiniens/LesPoroiniens.kt:7 |
| src/fr/mabrute | fr | 597251646967446227 | madara | multisrc | passed |  | src/fr/mabrute |
| src/fr/mangacorporation | fr | 1528177119657303302 | pizzareader | multisrc | passed |  | src/fr/mangacorporation |
| src/fr/mangadraftst | fr | 9171393765283160203 | crunchyscanst | multisrc | passed |  | src/fr/mangadraftst |
| src/fr/mangahubfr | fr | 3294884430139323314 | madara |  | manual | custom_kotlin_override | src/fr/mangahubfr/src/eu/kanade/tachiyomi/extension/fr/mangahubfr/MangaHubFr.kt:24 |
| src/fr/mangakawaii | fr | 1384625280015637699 |  |  | manual | unresolved_selectors | src/fr/mangakawaii/src/eu/kanade/tachiyomi/extension/fr/mangakawaii/MangaKawaii.kt:7 |
| src/fr/mangamoins | fr | 6508647660473520087 |  |  | manual | custom_interceptor_or_protocol | src/fr/mangamoins/src/eu/kanade/tachiyomi/extension/fr/mangamoins/MangaMoins.kt:9 |
| src/fr/manganova | fr | 514127183927359583 |  |  | manual | custom_interceptor_or_protocol | src/fr/manganova/src/eu/kanade/tachiyomi/extension/fr/manganova/MangaNova.kt:7 |
| src/fr/mangaplexe | fr | 1743749461698673410 |  |  | manual | unresolved_search_request | src/fr/mangaplexe/src/eu/kanade/tachiyomi/extension/fr/mangaplexe/Mangaplexe.kt:7 |
| src/fr/mangascantrad | fr | 540252682818453285 | madara | multisrc | passed |  | src/fr/mangascantrad |
| src/fr/mangasoriginesfr | fr | 4803238581797687746 |  |  | manual | unresolved_search_request | src/fr/mangasoriginesfr/src/eu/kanade/tachiyomi/extension/fr/mangasoriginesfr/MangasOriginesFr.kt:7 |
| src/fr/mangasoriginesst | fr | 5013781146332191867 | crunchyscanst | multisrc | passed |  | src/fr/mangasoriginesst |
| src/fr/nebulascans | fr | 8514406283382264835 |  |  | manual | custom_interceptor_or_protocol | src/fr/nebulascans/src/eu/kanade/tachiyomi/extension/fr/nebulascans/NebulaScans.kt:9 |
| src/fr/noblescans | fr | 1554801063048923990 | blossomscans |  | manual | unsupported_theme | src/fr/noblescans/build.gradle.kts:9 |
| src/fr/onlyyaoiscantrad | fr | 2059252679939585014 | oyst |  | blocked | blocked_webview | lib-multisrc/oyst/src/eu/kanade/tachiyomi/multisrc/oyst/Oyst.kt:220 |
| src/fr/onlyyuriscantrad | fr | 4342790297336080426 | oyst |  | blocked | blocked_webview | lib-multisrc/oyst/src/eu/kanade/tachiyomi/multisrc/oyst/Oyst.kt:220 |
| src/fr/ono | fr | 4944745470170824284 |  |  | blocked | blocked_webview | src/fr/ono/src/eu/kanade/tachiyomi/extension/fr/ono/Ono.kt:99 |
| src/fr/ortegascans | fr | 8598370605081191622 |  |  | manual | unresolved_search_request | src/fr/ortegascans/src/eu/kanade/tachiyomi/extension/fr/ortegascans/OrtegaScans.kt:11 |
| src/fr/pantheonscan | fr | 1615599506055429686 | madara | multisrc | passed |  | src/fr/pantheonscan |
| src/fr/poseidonscans | fr | 8936307069044646761 |  |  | manual | unresolved_selectors | src/fr/poseidonscans/src/eu/kanade/tachiyomi/extension/fr/poseidonscans/PoseidonScans.kt:11 |
| src/fr/punkrecords | fr | 4646674279369583651 |  |  | manual | unresolved_search_request | src/fr/punkrecords/src/eu/kanade/tachiyomi/extension/fr/punkrecords/PunkRecords.kt:7 |
| src/fr/rimuscans | fr | 203984087587807085 |  |  | manual | unresolved_json_mapping | src/fr/rimuscans/src/eu/kanade/tachiyomi/extension/fr/rimuscans/RimuScans.kt:11 |
| src/fr/scanhentaimenu | fr | 8214773311087111646 |  |  | manual | unresolved_search_request | src/fr/scanhentaimenu/src/eu/kanade/tachiyomi/extension/fr/scanhentaimenu/XManga.kt:7 |
| src/fr/scanmanga | fr | 2062108502806113139 |  |  | blocked | blocked_webview | src/fr/scanmanga/src/eu/kanade/tachiyomi/extension/fr/scanmanga/ScanManga.kt:231 |
| src/fr/scanr | fr | 5710047468564158686 |  |  | manual | unresolved_search_request | src/fr/scanr/src/eu/kanade/tachiyomi/extension/fr/scanr/ScanR.kt:7 |
| src/fr/scanreader | fr | 6450715347254021327 | scanreader |  | manual | unsupported_theme | src/fr/scanreader/build.gradle.kts:11 |
| src/fr/scantradunion | fr | 155525085323453412 |  |  | manual | unresolved_selectors | src/fr/scantradunion/src/eu/kanade/tachiyomi/extension/fr/scantradunion/ScantradUnion.kt:7 |
| src/fr/scanvf | fr | 2455131357585282669 | mmrcms | multisrc | passed |  | src/fr/scanvf |
| src/fr/softepsilonscan | fr | 4969929389259348100 | pam |  | blocked | native_bitmap_descramble | lib-multisrc/pam/src/eu/kanade/tachiyomi/multisrc/pam/ChapterCapture.kt:3 |
| src/fr/solarisscans | fr | 1172624746268381921 |  |  | manual | unresolved_search_request | src/fr/solarisscans/src/eu/kanade/tachiyomi/extension/fr/solarisscans/SolarisScans.kt:10 |
| src/fr/sushiscan | fr | 6516188872647980679 | mangathemesia | multisrc | passed |  | src/fr/sushiscan |
| src/fr/sushiscanst | fr | 3785501499483736350 | crunchyscanst | multisrc | passed |  | src/fr/sushiscanst |
| src/fr/toonfr | fr | 3235818654344600611 | madara | multisrc | passed |  | src/fr/toonfr |
| src/fr/universotakust | fr | 1356033538440383951 | crunchyscanst | multisrc | passed |  | src/fr/universotakust |
| src/fr/yureiscan | fr | 2709762600252838524 |  |  | manual | unresolved_json_mapping | src/fr/yureiscan/src/eu/kanade/tachiyomi/extension/fr/yureiscan/YureiScan.kt:7 |
| src/hi/readhindimanga | hi | 8535254632879099687 |  |  | manual | unresolved_search_request | src/hi/readhindimanga/src/eu/kanade/tachiyomi/extension/hi/readhindimanga/ReadHindiManga.kt:7 |
| src/id/Luvyaa | id | 1316015886884953118 | mangathemesia |  | manual | custom_kotlin_override | src/id/Luvyaa/src/eu/kanade/tachiyomi/extension/id/Luvyaa/Luvyaa.kt:87 |
| src/id/aarlas | id | 6495978594979776478 | zeistmanga | multisrc | passed |  | src/id/aarlas |
| src/id/ainzscansid | id | 6828652413569586396 | loneseal |  | blocked | native_bitmap_descramble | lib-multisrc/loneseal/src/eu/kanade/tachiyomi/multisrc/loneseal/UnscrambleInterceptor.kt:3 |
| src/id/apkomik | id | 6001354913238297546 | mangathemesia | multisrc | passed |  | src/id/apkomik |
| src/id/areakomik | id | 7657318872152395076 |  |  | manual | unresolved_search_request | src/id/areakomik/src/eu/kanade/tachiyomi/extension/id/areakomik/AreaKomik.kt:8 |
| src/id/astralscans | id | 829250309114015686 | mangathemesia |  | manual | custom_kotlin_override | src/id/astralscans/src/eu/kanade/tachiyomi/extension/id/astralscans/AstralScans.kt:29 |
| src/id/bacakomik | id | 4383360263234319058 | komikindo |  | manual | unsupported_theme | src/id/bacakomik/build.gradle.kts:11 |
| src/id/bacakomikpics | id | 3514720791890439676 |  |  | manual | unresolved_search_request | src/id/bacakomikpics/src/eu/kanade/tachiyomi/extension/id/bacakomikpics/BacaKomikPics.kt:7 |
| src/id/bacami | id | 2677079941490683989 |  |  | manual | custom_page_logic | src/id/bacami/src/eu/kanade/tachiyomi/extension/id/bacami/Bacami.kt:8 |
| src/id/cgbum | id | 1830727736083703316 |  |  | manual | unresolved_search_request | src/id/cgbum/src/eu/kanade/tachiyomi/extension/id/cgbum/Cgbum.kt:10 |
| src/id/comicaso | id | 1390978553596884683 |  |  | manual | custom_interceptor_or_protocol | src/id/comicaso/src/eu/kanade/tachiyomi/extension/id/comicaso/Comicaso.kt:12 |
| src/id/cosmicscansid | id | 6559481336553833282 |  |  | blocked | blocked_image_crypto | src/id/cosmicscansid/src/eu/kanade/tachiyomi/extension/id/cosmicscansid/ImageSession.kt:100 |
| src/id/crotpedia | id | 4023890583976163058 | zmanga | multisrc | passed |  | src/id/crotpedia |
| src/id/dojingnet | id | 8062443260299418342 | mangathemesia | multisrc | passed |  | src/id/dojingnet |
| src/id/doujindesu | id | 7704282043609669342 |  |  | manual | unsupported_crypto_flow | src/id/doujindesu/src/eu/kanade/tachiyomi/extension/id/doujindesu/Decryptor.kt:4 |
| src/id/doujinku | id | 4688509366795716377 | mangathemesia | multisrc | passed |  | src/id/doujinku |
| src/id/dreamteamsscans | id | 4473891485969679132 | loneseal |  | blocked | native_bitmap_descramble | lib-multisrc/loneseal/src/eu/kanade/tachiyomi/multisrc/loneseal/UnscrambleInterceptor.kt:3 |
| src/id/hatsu | id | 1840452132329278534 |  |  | manual | unresolved_search_request | src/id/hatsu/src/eu/kanade/tachiyomi/extension/id/hatsu/Hatsu.kt:7 |
| src/id/hentaicrot | id | 1764268677652741702 | oceanwp |  | manual | unsupported_theme | src/id/hentaicrot/build.gradle.kts:11 |
| src/id/holotoon | id | 3970113862660733375 |  |  | blocked | blocked_webview | src/id/holotoon/src/eu/kanade/tachiyomi/extension/id/holotoon/Challenge.kt:13 |
| src/id/hwago | id | 5490253431755133280 | hwalumi |  | manual | unsupported_theme | src/id/hwago/build.gradle.kts:11 |
| src/id/ikiru | id | 2471382203854600486 |  |  | manual | unresolved_search_request | src/id/ikiru/src/eu/kanade/tachiyomi/extension/id/ikiru/Ikiru.kt:7 |
| src/id/inazumanga | id | 1645729642561182833 | zeistmanga |  | manual | custom_kotlin_override | src/id/inazumanga/src/eu/kanade/tachiyomi/extension/id/inazumanga/ReYume.kt:31 |
| src/id/iniotaku | id | 5311518849697361922 | zeistmanga |  | manual | custom_kotlin_override | src/id/iniotaku/src/eu/kanade/tachiyomi/extension/id/iniotaku/IniOtaku.kt:78 |
| src/id/izanamiscans | id | 831567442922111170 | mangathemesia | multisrc | passed |  | src/id/izanamiscans |
| src/id/kaguya | id | 3822381168124807791 | aesir |  | blocked | native_bitmap_descramble | lib-multisrc/aesir/src/eu/kanade/tachiyomi/multisrc/aesir/ScrambleInterceptor.kt:3 |
| src/id/kanzenin | id | 8834320474567176246 | mangathemesia | multisrc | passed |  | src/id/kanzenin |
| src/id/keikomik | id | 9193340322612780041 |  |  | manual | unresolved_search_request | src/id/keikomik/src/eu/kanade/tachiyomi/extension/id/keikomik/Keikomik.kt:7 |
| src/id/kiryuu | id | 3639673976007021338 | natsuid |  | manual | unsupported_theme | src/id/kiryuu/build.gradle.kts:11 |
| src/id/klikmanga | id | 5213948951740602020 | madara | multisrc | passed |  | src/id/klikmanga |
| src/id/kombatch | id | 911623545095065045 | mangathemesia | multisrc | passed |  | src/id/kombatch |
| src/id/komikav | id | 7875815514004535629 |  |  | manual | unresolved_search_request | src/id/komikav/src/eu/kanade/tachiyomi/extension/id/komikav/KomikAV.kt:9 |
| src/id/komikdewasa | id | 8753851309776247979 | mangathemesia | multisrc | passed |  | src/id/komikdewasa |
| src/id/komikdewasaart | id | 6053881646324024096 | mangathemesia | multisrc | passed |  | src/id/komikdewasaart |
| src/id/komikindo | id | 1210328269637877420 | mangathemesia | multisrc | passed |  | src/id/komikindo |
| src/id/komikindoid | id | 5384836574731339537 | komikindo |  | manual | unsupported_theme | src/id/komikindoid/build.gradle.kts:11 |
| src/id/komikmu | id | 3003360347791538503 | mangathemesia | multisrc | passed |  | src/id/komikmu |
| src/id/komiknesia | id | 8916278596443930510 |  |  | manual | unsupported_crypto_flow | src/id/komiknesia/src/eu/kanade/tachiyomi/extension/id/komiknesia/KomikNesia.kt:7 |
| src/id/komiknextgonline | id | 5850393134813310906 |  |  | manual | unresolved_selectors | src/id/komiknextgonline/src/eu/kanade/tachiyomi/extension/id/komiknextgonline/KomikNextGOnline.kt:8 |
| src/id/komikrealm | id | 6398435372809698551 |  |  | manual | unresolved_json_mapping | src/id/komikrealm/src/eu/kanade/tachiyomi/extension/id/komikrealm/KomikRealm.kt:8 |
| src/id/komikstation | id | 6148605743576635261 | mangathemesia | multisrc | passed |  | src/id/komikstation |
| src/id/komiktap | id | 8162933120097302217 | mangathemesia |  | blocked | blocked_antibot_pow | src/id/komiktap/src/eu/kanade/tachiyomi/extension/id/komiktap/Komiktap.kt:19 |
| src/id/komiku | id | 4838485846640015979 |  |  | manual | custom_interceptor_or_protocol | src/id/komiku/src/eu/kanade/tachiyomi/extension/id/komiku/Komiku.kt:9 |
| src/id/komikucom | id | 8489420317813224728 |  |  | manual | unresolved_search_request | src/id/komikucom/src/eu/kanade/tachiyomi/extension/id/komikucom/KomikuCom.kt:7 |
| src/id/komikzoid | id | 2556223347862084050 | colorlibanime |  | manual | unsupported_theme | src/id/komikzoid/build.gradle.kts:11 |
| src/id/koronaxscan | id | 6708509143976405352 |  |  | manual | unresolved_search_request | src/id/koronaxscan/src/eu/kanade/tachiyomi/extension/id/koronaxscan/KoronaxScan.kt:7 |
| src/id/kumapoi | id | 5075847076783200426 | mangathemesia | multisrc | passed |  | src/id/kumapoi |
| src/id/kumopoi | id | 5610091745946956485 | aesir |  | blocked | native_bitmap_descramble | lib-multisrc/aesir/src/eu/kanade/tachiyomi/multisrc/aesir/ScrambleInterceptor.kt:3 |
| src/id/kuromanga | id | 3545985978448263801 | mangathemesia | multisrc | passed |  | src/id/kuromanga |
| src/id/lepoytl | id | 1601772753251290758 | zeistmanga | multisrc | passed |  | src/id/lepoytl |
| src/id/lightsaberscanlation | id | 8679631183751683121 | zeistmanga | multisrc | passed |  | src/id/lightsaberscanlation |
| src/id/lumoskomik | id | 2530259860313477889 | hwalumi |  | manual | unsupported_theme | src/id/lumoskomik/build.gradle.kts:11 |
| src/id/maidmanga | id | 5716614438725518956 | zmanga | multisrc | passed |  | src/id/maidmanga |
| src/id/mangacan | id | 4396938423130345004 | mangathemesia | multisrc | passed |  | src/id/mangacan |
| src/id/mangalay | id | 7859511511298731707 |  |  | manual | unresolved_search_request | src/id/mangalay/src/eu/kanade/tachiyomi/extension/id/mangalay/Mangalay.kt:7 |
| src/id/mangapoi | id | 3996702149989218625 | zmanga | multisrc | passed |  | src/id/mangapoi |
| src/id/mangasusu | id | 8157748444640827548 | mangathemesia |  | blocked | blocked_antibot_pow | src/id/mangasusu/src/eu/kanade/tachiyomi/extension/id/mangasusu/Mangasusu.kt:17 |
| src/id/manhwadesu | id | 8258394658125354785 | mangathemesia | multisrc | passed |  | src/id/manhwadesu |
| src/id/manhwaindo | id | 862941840467210819 | manhwaindo |  | manual | unsupported_theme | src/id/manhwaindo/build.gradle.kts:11 |
| src/id/manhwalandbaby | id | 124510956969746592 | mangathemesia | multisrc | passed |  | src/id/manhwalandbaby |
| src/id/manhwalandmom | id | 4281611327457686416 | manhwaindo |  | manual | unsupported_theme | src/id/manhwalandmom/build.gradle.kts:11 |
| src/id/manhwalistid | id | 3111049819536223391 | mangathemesia | multisrc | passed |  | src/id/manhwalistid |
| src/id/mgkomik | id | 385263422541320229 |  |  | manual | unresolved_search_request | src/id/mgkomik/src/eu/kanade/tachiyomi/extension/id/mgkomik/MGKomik.kt:8 |
| src/id/mihentai | id | 3141331376595743728 | mangathemesia | multisrc | passed |  | src/id/mihentai |
| src/id/mikoroku | id | 3301575578433973235 |  |  | manual | custom_interceptor_or_protocol | src/id/mikoroku/src/eu/kanade/tachiyomi/extension/id/mikoroku/MikoRoku.kt:13 |
| src/id/mirrorkomik | id | 6916717115805451393 |  |  | manual | unresolved_json_mapping | src/id/mirrorkomik/src/eu/kanade/tachiyomi/extension/id/mirrorkomik/MirrorKomik.kt:8 |
| src/id/mynimeku | id | 6284366006264742121 |  |  | manual | unresolved_search_request | src/id/mynimeku/src/eu/kanade/tachiyomi/extension/id/mynimeku/MyNimeku.kt:8 |
| src/id/narasininja | id | 4748581925941451102 |  |  | manual | unresolved_search_request | src/id/narasininja/src/eu/kanade/tachiyomi/extension/id/narasininja/NarasiNinja.kt:10 |
| src/id/natsu | id | 778073414277513172 | natsuid |  | manual | unsupported_theme | src/id/natsu/build.gradle.kts:11 |
| src/id/ngamenkomik | id | 4607768416266139943 | zeistmanga | multisrc | passed |  | src/id/ngamenkomik |
| src/id/ngomik | id | 5360960267485387879 | mangathemesia | multisrc | passed |  | src/id/ngomik |
| src/id/noromax | id | 2636071300407720294 | mangathemesia | multisrc | passed |  | src/id/noromax |
| src/id/omicaso | id | 7347711054392056906 |  |  | manual | unresolved_search_request | src/id/omicaso/src/eu/kanade/tachiyomi/extension/id/omicaso/Omicaso.kt:8 |
| src/id/otascans | id | 2170345400165397182 | madara | multisrc | passed |  | src/id/otascans |
| src/id/pixhentai | id | 7447468764477211885 | oceanwp |  | manual | unsupported_theme | src/id/pixhentai/build.gradle.kts:11 |
| src/id/pramramadhan | id | 637793516114361627 |  | transpiled | passed |  | src/id/pramramadhan |
| src/id/riztranslation | id | 7209416153926734838 |  |  | manual | custom_interceptor_or_protocol | src/id/riztranslation/src/eu/kanade/tachiyomi/extension/id/riztranslation/Riztranslation.kt:7 |
| src/id/roseveil | id | 5328028029485519937 | loneseal |  | blocked | native_bitmap_descramble | lib-multisrc/loneseal/src/eu/kanade/tachiyomi/multisrc/loneseal/UnscrambleInterceptor.kt:3 |
| src/id/rosyscans | id | 9147884000487951300 | mangathemesia | multisrc | passed |  | src/id/rosyscans |
| src/id/ryukomik | id | 8514921831398456146 |  |  | manual | unresolved_search_request | src/id/ryukomik/src/eu/kanade/tachiyomi/extension/id/ryukomik/Ryukomik.kt:9 |
| src/id/sasangeyou | id | 1153502662292268302 | mangathemesia | multisrc | passed |  | src/id/sasangeyou |
| src/id/sektedoujin | id | 7949854430526190429 |  |  | manual | unresolved_json_mapping | src/id/sektedoujin/src/eu/kanade/tachiyomi/extension/id/sektedoujin/SekteDoujin.kt:8 |
| src/id/sektekomik | id | 7081372932062301579 | colorlibanime |  | manual | unsupported_theme | src/id/sektekomik/build.gradle.kts:11 |
| src/id/shinigami | id | 3411809758861089969 |  |  | manual | unresolved_json_mapping | src/id/shinigami/src/eu/kanade/tachiyomi/extension/id/shinigami/Shinigami.kt:8 |
| src/id/shirodoujin | id | 8468586261171749665 | zmanga |  | manual | custom_kotlin_override | src/id/shirodoujin/src/eu/kanade/tachiyomi/extension/id/shirodoujin/Shirodoujin.kt:1 |
| src/id/shiyurasub | id | 7106013231844823613 | zeistmanga | multisrc | passed |  | src/id/shiyurasub |
| src/id/siimanga | id | 4762501899936439936 |  |  | manual | custom_interceptor_or_protocol | src/id/siimanga/src/eu/kanade/tachiyomi/extension/id/siimanga/Siikomik.kt:13 |
| src/id/softkomik | id | 4398521787288838980 |  |  | blocked | blocked_webview | src/id/softkomik/src/eu/kanade/tachiyomi/extension/id/softkomik/Softkomik.kt:473 |
| src/id/soulscans | id | 8061354444776372735 | loneseal |  | blocked | native_bitmap_descramble | lib-multisrc/loneseal/src/eu/kanade/tachiyomi/multisrc/loneseal/UnscrambleInterceptor.kt:3 |
| src/id/storyaboutus | id | 2424286971640099156 |  |  | blocked | native_bitmap_descramble | src/id/storyaboutus/src/eu/kanade/tachiyomi/extension/id/storyaboutus/StoryAboutUs.kt:3 |
| src/id/themanga | id | 4154955713546598190 |  | transpiled | passed |  | src/id/themanga |
| src/id/thrivemoe | id | 7393757347027318072 |  |  | manual | unresolved_json_mapping | src/id/thrivemoe/src/eu/kanade/tachiyomi/extension/id/thrivemoe/ThriveMoe.kt:7 |
| src/id/voratoon | id | 972717448578983812 |  |  | blocked | blocked_webview | src/id/voratoon/src/eu/kanade/tachiyomi/extension/id/voratoon/VoraToon.kt:127 |
| src/id/westmanga | id | 8883916630998758688 |  |  | manual | custom_interceptor_or_protocol | src/id/westmanga/src/eu/kanade/tachiyomi/extension/id/westmanga/WestManga.kt:9 |
| src/id/wurmz | id | 925868633785419090 |  |  | manual | unresolved_json_mapping | src/id/wurmz/src/eu/kanade/tachiyomi/extension/id/wurmz/Wurmz.kt:7 |
| src/it/animegdrclub | it | 726858430404746545 |  |  | manual | unresolved_search_request | src/it/animegdrclub/src/eu/kanade/tachiyomi/extension/it/animegdrclub/AnimeGDRClub.kt:7 |
| src/it/animeshinigami | it | 8234656044798917709 | madara | multisrc | passed |  | src/it/animeshinigami |
| src/it/ddtteam | it | 4975929166626394514 | pizzareader |  | manual | custom_kotlin_override | src/it/ddtteam/src/eu/kanade/tachiyomi/extension/it/ddtteam/DdtTeam.kt:11 |
| src/it/gto | it | 2773063800266255222 | pizzareader | multisrc | passed |  | src/it/gto |
| src/it/hastateam | it | 3278618591126542009 | pizzareader |  | manual | custom_kotlin_override | src/it/hastateam/src/eu/kanade/tachiyomi/extension/it/hastateam/HastaTeam.kt:11 |
| src/it/hentaiarchive | it | 6052929656772429531 |  |  | manual | unresolved_selectors | src/it/hentaiarchive/src/eu/kanade/tachiyomi/extension/it/hentaiarchive/HentaiArchive.kt:7 |
| src/it/hentaifantasy | it | 398037379041422243 |  |  | manual | unresolved_search_request | src/it/hentaifantasy/src/eu/kanade/tachiyomi/extension/it/hentaifantasy/HentaiFantasy.kt:8 |
| src/it/hentaiita | it | 5279259667822182743 |  |  | manual | unresolved_search_request | src/it/hentaiita/src/eu/kanade/tachiyomi/extension/it/hentaiita/HentaiIta.kt:9 |
| src/it/hentaizone | it | 7646644620523526397 |  |  | manual | unresolved_search_request | src/it/hentaizone/src/eu/kanade/tachiyomi/extension/it/hentaizone/HentaiZone.kt:9 |
| src/it/juinjutsuteamreader | it | 1779918793601923139 | foolslide |  | manual | custom_kotlin_override | src/it/juinjutsuteamreader/src/eu/kanade/tachiyomi/extension/it/juinjutsuteamreader/JuinJutsuTeamReader.kt:45 |
| src/it/lupiteam | it | 148102640598931038 | pizzareader | multisrc | passed |  | src/it/lupiteam |
| src/it/mangaworld | it | 7114846210461894145 | mangaworld |  | manual | unsupported_theme | src/it/mangaworld/build.gradle.kts:11 |
| src/it/mangaworldadult | it | 392961957042768607 | mangaworld |  | manual | unsupported_theme | src/it/mangaworldadult/build.gradle.kts:11 |
| src/it/nifteam | it | 7816508865953731299 | foolslide | multisrc | passed |  | src/it/nifteam |
| src/it/pelateam | it | 5135856828016450786 |  |  | manual | unresolved_search_request | src/it/pelateam/src/eu/kanade/tachiyomi/extension/it/pelateam/PelaTeam.kt:7 |
| src/it/phoenixscans | it | 6272882172599295519 | pizzareader | multisrc | passed |  | src/it/phoenixscans |
| src/it/shinobiscans | it | 7733551911826034167 | madara | multisrc | passed |  | src/it/shinobiscans |
| src/it/tuttoanimemanga | it | 2102507871480604746 | pizzareader | multisrc | passed |  | src/it/tuttoanimemanga |
| src/it/walpurgisscan | it | 6566957355096372149 | mangathemesia | multisrc | passed |  | src/it/walpurgisscan |
| src/it/zeurelscan | it | 8830049663587145084 |  |  | manual | unresolved_search_request | src/it/zeurelscan/src/eu/kanade/tachiyomi/extension/it/zeurelscan/ZeurelScan.kt:7 |
| src/ja/alphapolis | ja | 1943011614685426671 |  |  | blocked | native_bitmap_descramble | src/ja/alphapolis/src/eu/kanade/tachiyomi/extension/ja/alphapolis/ImageInterceptor.kt:3 |
| src/ja/amebamanga | ja | 2623577517578458051 |  |  | blocked | native_bitmap_descramble | src/ja/amebamanga/src/eu/kanade/tachiyomi/extension/ja/amebamanga/ImageInterceptor.kt:3 |
| src/ja/asacomi | ja | 6455606609436338494 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/bibibicomic | ja | 3726193166490568923 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/bigcomics | ja | 2944603286439592172 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/booklistastudio | ja | 4993360009034397146 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/booklive | ja | 7845281380500415137 |  |  | blocked | blocked_bitmap_drm | src/ja/booklive/src/eu/kanade/tachiyomi/extension/ja/booklive/BookLive.kt:9 |
| src/ja/bookwalkerjp | ja | 7753308828123873766 |  |  | blocked | blocked_bitmap_drm | src/ja/bookwalkerjp/src/eu/kanade/tachiyomi/extension/ja/bookwalkerjp/BookWalkerJp.kt:9 |
| src/ja/championcross | ja | 4711824862797870329 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/ciaoplus | ja | 1585589665574145721 |  |  | blocked | native_bitmap_descramble | src/ja/ciaoplus/src/eu/kanade/tachiyomi/extension/ja/ciaoplus/ImageInterceptor.kt:3 |
| src/ja/cmoa | ja | 1222039348961733003 |  |  | blocked | blocked_bitmap_drm | src/ja/cmoa/src/eu/kanade/tachiyomi/extension/ja/cmoa/Cmoa.kt:9 |
| src/ja/comicaction | ja | 3399001455113605946 | gigaviewer |  | blocked | native_bitmap_descramble | lib-multisrc/gigaviewer/src/eu/kanade/tachiyomi/multisrc/gigaviewer/ImageInterceptor.kt:3 |
| src/ja/comicboost | ja | 1188951475836296058 |  |  | blocked | blocked_bitmap_drm | src/ja/comicboost/src/eu/kanade/tachiyomi/extension/ja/comicboost/ComicBoost.kt:5 |
| src/ja/comicborder | ja | 1077630719925082256 | gigaviewer |  | blocked | native_bitmap_descramble | lib-multisrc/gigaviewer/src/eu/kanade/tachiyomi/multisrc/gigaviewer/ImageInterceptor.kt:3 |
| src/ja/comicdays | ja | 5332604811772266259 | gigaviewer |  | blocked | native_bitmap_descramble | lib-multisrc/gigaviewer/src/eu/kanade/tachiyomi/multisrc/gigaviewer/ImageInterceptor.kt:3 |
| src/ja/comicearthstar | ja | 3574188328700228273 | gigaviewer |  | blocked | native_bitmap_descramble | lib-multisrc/gigaviewer/src/eu/kanade/tachiyomi/multisrc/gigaviewer/ImageInterceptor.kt:3 |
| src/ja/comicfesta | ja | 8029218690220992872 |  |  | blocked | blocked_bitmap_drm | src/ja/comicfesta/src/eu/kanade/tachiyomi/extension/ja/comicfesta/ComicFesta.kt:8 |
| src/ja/comicfuz | ja | 7341666123577520203 |  |  | blocked | blocked_image_crypto | src/ja/comicfuz/src/eu/kanade/tachiyomi/extension/ja/comicfuz/ImageInterceptor.kt:31 |
| src/ja/comicgardo | ja | 3118962894631295374 | gigaviewer |  | blocked | native_bitmap_descramble | lib-multisrc/gigaviewer/src/eu/kanade/tachiyomi/multisrc/gigaviewer/ImageInterceptor.kt:3 |
| src/ja/comicgrast | ja | 218928749727744731 |  |  | blocked | native_bitmap_descramble | src/ja/comicgrast/src/eu/kanade/tachiyomi/extension/ja/comicgrast/ImageInterceptor.kt:3 |
| src/ja/comicmeteor | ja | 7760875295931980663 |  |  | blocked | blocked_bitmap_drm | src/ja/comicmeteor/src/eu/kanade/tachiyomi/extension/ja/comicmeteor/ComicMeteor.kt:6 |
| src/ja/comicnettai | ja | 1398057210066455013 |  |  | blocked | blocked_bitmap_drm | src/ja/comicnettai/src/eu/kanade/tachiyomi/extension/ja/comicnettai/ComicNettai.kt:5 |
| src/ja/comicogyaaa | ja | 3754263546482783493 | gigaviewer |  | blocked | native_bitmap_descramble | lib-multisrc/gigaviewer/src/eu/kanade/tachiyomi/multisrc/gigaviewer/ImageInterceptor.kt:3 |
| src/ja/comicpash | ja | 6626616605316433619 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/comicride | ja | 6786869574657969795 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/comicroombase | ja | 1887776535756811938 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/comicryu | ja | 1496675570830588004 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/comicseasons | ja | 5198063407173750376 | gigaviewer |  | blocked | native_bitmap_descramble | lib-multisrc/gigaviewer/src/eu/kanade/tachiyomi/multisrc/gigaviewer/ImageInterceptor.kt:3 |
| src/ja/comictrail | ja | 1668208127536452428 | gigaviewer |  | blocked | native_bitmap_descramble | lib-multisrc/gigaviewer/src/eu/kanade/tachiyomi/multisrc/gigaviewer/ImageInterceptor.kt:3 |
| src/ja/comicyours | ja | 6785510785647577495 | gigaviewer |  | blocked | native_bitmap_descramble | lib-multisrc/gigaviewer/src/eu/kanade/tachiyomi/multisrc/gigaviewer/ImageInterceptor.kt:3 |
| src/ja/comirela | ja | 58641447023846824 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/corocoroonline | ja | 7153368437486297689 |  |  | blocked | blocked_image_crypto | src/ja/corocoroonline/src/eu/kanade/tachiyomi/extension/ja/corocoroonline/ImageInterceptor.kt:18 |
| src/ja/coronaex | ja | 4760608706245794364 |  |  | blocked | native_bitmap_descramble | src/ja/coronaex/src/eu/kanade/tachiyomi/extension/ja/coronaex/ImageInterceptor.kt:3 |
| src/ja/cycomi | ja | 8354556596244088751 |  |  | manual | custom_interceptor_or_protocol | src/ja/cycomi/src/eu/kanade/tachiyomi/extension/ja/cycomi/CyComi.kt:11 |
| src/ja/daysneo | ja | 4655533104466661727 |  |  | manual | unresolved_search_request | src/ja/daysneo/src/eu/kanade/tachiyomi/extension/ja/daysneo/DaysNeo.kt:7 |
| src/ja/dennomavo | ja | 3771944966169823557 |  |  | manual | unresolved_selectors | src/ja/dennomavo/src/eu/kanade/tachiyomi/extension/ja/dennomavo/DennoMavo.kt:7 |
| src/ja/dmm | ja | 7153958782880204235 |  |  | blocked | blocked_bitmap_drm | src/ja/dmm/src/eu/kanade/tachiyomi/extension/ja/dmm/Dmm.kt:8 |
| src/ja/dmm | ja | 6425776937733405129 |  |  | blocked | blocked_bitmap_drm | src/ja/dmm/src/eu/kanade/tachiyomi/extension/ja/dmm/Dmm.kt:8 |
| src/ja/docomo | ja | 2833994049092509182 |  |  | blocked | blocked_bitmap_drm | src/ja/docomo/src/eu/kanade/tachiyomi/extension/ja/docomo/Docomo.kt:5 |
| src/ja/dokiraw | ja | 3967449247820755680 |  |  | manual | unresolved_selectors | src/ja/dokiraw/src/eu/kanade/tachiyomi/extension/ja/dokiraw/Dokiraw.kt:8 |
| src/ja/drecomics | ja | 8766832343449907432 |  |  | blocked | blocked_image_crypto | src/ja/drecomics/src/eu/kanade/tachiyomi/extension/ja/drecomics/ImageInterceptor.kt:25 |
| src/ja/ebookjapan | ja | 124967435702149192 |  |  | blocked | native_bitmap_descramble | src/ja/ebookjapan/src/eu/kanade/tachiyomi/extension/ja/ebookjapan/ImageInterceptor.kt:3 |
| src/ja/feelweb | ja | 96841390298894778 | gigaviewer |  | blocked | native_bitmap_descramble | lib-multisrc/gigaviewer/src/eu/kanade/tachiyomi/multisrc/gigaviewer/ImageInterceptor.kt:3 |
| src/ja/firecross | ja | 6276622162610581454 |  |  | blocked | blocked_bitmap_drm | src/ja/firecross/src/eu/kanade/tachiyomi/extension/ja/firecross/FireCross.kt:9 |
| src/ja/flowercomics | ja | 6525907185900913523 |  |  | blocked | blocked_image_crypto | src/ja/flowercomics/src/eu/kanade/tachiyomi/extension/ja/flowercomics/ImageInterceptor.kt:18 |
| src/ja/fodfuji | ja | 813084616937908482 |  |  | blocked | native_bitmap_descramble | src/ja/fodfuji/src/eu/kanade/tachiyomi/extension/ja/fodfuji/ImageInterceptor.kt:3 |
| src/ja/ganganonline | ja | 1467355738916791140 |  |  | manual | unresolved_selectors | src/ja/ganganonline/src/eu/kanade/tachiyomi/extension/ja/ganganonline/GanganOnline.kt:8 |
| src/ja/ganma | ja | 8045942616403978870 |  |  | manual | custom_interceptor_or_protocol | src/ja/ganma/src/eu/kanade/tachiyomi/extension/ja/ganma/Ganma.kt:10 |
| src/ja/gaugaumonsterplus | ja | 9220365500598403749 |  |  | blocked | blocked_bitmap_drm | src/ja/gaugaumonsterplus/src/eu/kanade/tachiyomi/extension/ja/gaugaumonsterplus/GaugauMonsterPlus.kt:6 |
| src/ja/gcomi | ja | 7310112963091407823 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/gorakuweb | ja | 8261703368756535165 |  |  | blocked | blocked_image_crypto | src/ja/gorakuweb/src/eu/kanade/tachiyomi/extension/ja/gorakuweb/ImageInterceptor.kt:18 |
| src/ja/hachiraw | ja | 8574043921162024664 |  |  | manual | unresolved_search_request | src/ja/hachiraw/src/eu/kanade/tachiyomi/extension/ja/hachiraw/Hachiraw.kt:8 |
| src/ja/hakusensha | ja | 3812676510487645204 |  |  | blocked | blocked_bitmap_drm | src/ja/hakusensha/src/eu/kanade/tachiyomi/extension/ja/hakusensha/Hakusensha.kt:9 |
| src/ja/hanayume | ja | 6820605856874807465 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/hayacomic | ja | 5820719158683766054 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/hentaione | ja | 4943901964119803158 |  |  | manual | unresolved_search_request | src/ja/hentaione/src/eu/kanade/tachiyomi/extension/ja/hentaione/HentaiOne.kt:8 |
| src/ja/herosweb | ja | 6981500022236807277 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/honto | ja | 4717734884893722363 |  |  | blocked | blocked_bitmap_drm | src/ja/honto/src/eu/kanade/tachiyomi/extension/ja/honto/Honto.kt:9 |
| src/ja/ichicomi | ja | 2248461957459826404 | gigaviewer |  | blocked | native_bitmap_descramble | lib-multisrc/gigaviewer/src/eu/kanade/tachiyomi/multisrc/gigaviewer/ImageInterceptor.kt:3 |
| src/ja/idolgravureprincessdate | ja | 5414342435310010512 |  |  | manual | unresolved_search_request | src/ja/idolgravureprincessdate/src/eu/kanade/tachiyomi/extension/ja/idolgravureprincessdate/IdolGravureprincessDate.kt:8 |
| src/ja/jestful | ja | 7655990874385542347 |  | transpiled | passed |  | src/ja/jestful |
| src/ja/jmanga | ja | 6141590427749684419 | mangareader | multisrc | passed |  | src/ja/jmanga |
| src/ja/jnbooks | ja | 2876739237900975302 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/jumprookie | ja | 4194563020378281165 |  | transpiled | passed |  | src/ja/jumprookie |
| src/ja/jumptoon | ja | 2618336401735517644 |  |  | blocked | native_bitmap_descramble | src/ja/jumptoon/src/eu/kanade/tachiyomi/extension/ja/jumptoon/ImageInterceptor.kt:3 |
| src/ja/kadocomi | ja | 8396089563187142394 |  |  | manual | custom_interceptor_or_protocol | src/ja/kadocomi/src/eu/kanade/tachiyomi/extension/ja/kadocomi/KadoComi.kt:12 |
| src/ja/kimicomi | ja | 645302785022492537 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/kisslove | ja | 6304246026723672697 |  |  | manual | unresolved_json_mapping | src/ja/kisslove/src/eu/kanade/tachiyomi/extension/ja/kisslove/KissLove.kt:9 |
| src/ja/klmanga | ja | 8259697963479062674 | zing |  | manual | unsupported_theme | src/ja/klmanga/build.gradle.kts:11 |
| src/ja/klto9 | ja | 3136857802804349121 |  |  | manual | unresolved_search_request | src/ja/klto9/src/eu/kanade/tachiyomi/extension/ja/klto9/Klto9.kt:9 |
| src/ja/kmansin09 | ja | 4046163527731172053 | madara | multisrc | passed |  | src/ja/kmansin09 |
| src/ja/kumaraw | ja | 6580524146378639197 |  |  | manual | unresolved_selectors | src/ja/kumaraw/src/eu/kanade/tachiyomi/extension/ja/kumaraw/Kumaraw.kt:8 |
| src/ja/kuragebunch | ja | 3000787516439188863 | gigaviewer |  | blocked | native_bitmap_descramble | lib-multisrc/gigaviewer/src/eu/kanade/tachiyomi/multisrc/gigaviewer/ImageInterceptor.kt:3 |
| src/ja/lezhincomics | ja | 476120767513598618 |  |  | manual | custom_interceptor_or_protocol | src/ja/lezhincomics/src/eu/kanade/tachiyomi/extension/ja/lezhincomics/LezhinComics.kt:13 |
| src/ja/linemanga | ja | 7324763859222949244 |  |  | blocked | native_bitmap_descramble | src/ja/linemanga/src/eu/kanade/tachiyomi/extension/ja/linemanga/ImageInterceptor.kt:3 |
| src/ja/magazinepocket | ja | 583369548372015159 |  |  | blocked | native_bitmap_descramble | src/ja/magazinepocket/src/eu/kanade/tachiyomi/extension/ja/magazinepocket/ImageInterceptor.kt:3 |
| src/ja/magcomi | ja | 8643773902904736600 | gigaviewer |  | blocked | native_bitmap_descramble | lib-multisrc/gigaviewer/src/eu/kanade/tachiyomi/multisrc/gigaviewer/ImageInterceptor.kt:3 |
| src/ja/magkan | ja | 8826192789792786070 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/manga1000 | ja | 2990178902658283254 |  | transpiled | passed |  | src/ja/manga1000 |
| src/ja/mangabang | ja | 6323380629311776595 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/mangaboxme | ja | 1624494110013319952 |  |  | manual | custom_interceptor_or_protocol | src/ja/mangaboxme/src/eu/kanade/tachiyomi/extension/ja/mangaboxme/MangaBoxMe.kt:12 |
| src/ja/mangabu | ja | 1497299793762441095 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/mangafive | ja | 8712903623054427832 |  |  | blocked | blocked_bitmap_drm | src/ja/mangafive/src/eu/kanade/tachiyomi/extension/ja/mangafive/MangaFive.kt:8 |
| src/ja/mangahotweb | ja | 3776633555263451123 |  |  | blocked | native_bitmap_descramble | src/ja/mangahotweb/src/eu/kanade/tachiyomi/extension/ja/mangahotweb/ImageInterceptor.kt:3 |
| src/ja/mangakingdom | ja | 3806352284314527898 |  |  | blocked | native_bitmap_descramble | src/ja/mangakingdom/src/eu/kanade/tachiyomi/extension/ja/mangakingdom/ImageInterceptor.kt:3 |
| src/ja/mangakoma | ja | 7992028141782192896 | liliana |  | manual | custom_kotlin_override | src/ja/mangakoma/src/eu/kanade/tachiyomi/extension/ja/mangakoma/MangaKoma.kt:113 |
| src/ja/mangakuro | ja | 4278045440527026000 |  |  | manual | unresolved_search_request | src/ja/mangakuro/src/eu/kanade/tachiyomi/extension/ja/mangakuro/MangaKuro.kt:7 |
| src/ja/mangalt | ja | 1153097454471755439 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/mangamee | ja | 5152016637336953348 |  |  | manual | custom_interceptor_or_protocol | src/ja/mangamee/src/eu/kanade/tachiyomi/extension/ja/mangamee/MangaMee.kt:11 |
| src/ja/mangameets | ja | 2561264003659474410 |  |  | manual | unresolved_json_mapping | src/ja/mangameets/src/eu/kanade/tachiyomi/extension/ja/mangameets/MangaMeets.kt:7 |
| src/ja/mangano | ja | 7717838940254847800 |  |  | manual | custom_interceptor_or_protocol | src/ja/mangano/src/eu/kanade/tachiyomi/extension/ja/mangano/MangaNo.kt:13 |
| src/ja/mangaone | ja | 7948822981386785924 |  |  | blocked | blocked_image_crypto | src/ja/mangaone/src/eu/kanade/tachiyomi/extension/ja/mangaone/ImageInterceptor.kt:18 |
| src/ja/mangaparkpublisher | ja | 2905661176145448719 |  |  | manual | custom_interceptor_or_protocol | src/ja/mangaparkpublisher/src/eu/kanade/tachiyomi/extension/ja/mangaparkpublisher/MangaParkPublisher.kt:9 |
| src/ja/mangaraw | ja | 7355525645759373300 |  |  | manual | unresolved_json_mapping | src/ja/mangaraw/src/eu/kanade/tachiyomi/extension/ja/mangaraw/MangaRaw.kt:9 |
| src/ja/mangarawai | ja | 2961776281695568757 |  |  | blocked | native_bitmap_descramble | src/ja/mangarawai/src/eu/kanade/tachiyomi/extension/ja/mangarawai/ImageInterceptor.kt:3 |
| src/ja/mangarawbest | ja | 5626323664838879030 |  |  | blocked | blocked_webview | src/ja/mangarawbest/src/eu/kanade/tachiyomi/extension/ja/mangarawbest/Mangarawbest.kt:122 |
| src/ja/mangarawink | ja | 3854652698619054740 |  |  | manual | unresolved_search_request | src/ja/mangarawink/src/eu/kanade/tachiyomi/extension/ja/mangarawink/Mangarawink.kt:7 |
| src/ja/mangarawjp | ja | 3036990057284261953 |  |  | manual | unresolved_search_request | src/ja/mangarawjp/src/eu/kanade/tachiyomi/extension/ja/mangarawjp/MangaRawJP.kt:8 |
| src/ja/mangaruu | ja | 666279889019994075 |  |  | blocked | native_bitmap_descramble | src/ja/mangaruu/src/eu/kanade/tachiyomi/extension/ja/mangaruu/Mangaruu.kt:3 |
| src/ja/mangarw | ja | 7145934117309913101 |  |  | manual | unresolved_selectors | src/ja/mangarw/src/eu/kanade/tachiyomi/extension/ja/mangarw/MangaRw.kt:8 |
| src/ja/mangasaison | ja | 7468001507218227155 |  |  | blocked | blocked_image_crypto | src/ja/mangasaison/src/eu/kanade/tachiyomi/extension/ja/mangasaison/ImageInterceptor.kt:17 |
| src/ja/mangaspa | ja | 2566686121922544500 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/mangatimesquare | ja | 5972758064357912813 | gigaviewer |  | blocked | native_bitmap_descramble | lib-multisrc/gigaviewer/src/eu/kanade/tachiyomi/multisrc/gigaviewer/ImageInterceptor.kt:3 |
| src/ja/mangatoshokanz | ja | 7564150377964448106 |  |  | blocked | native_bitmap_descramble | src/ja/mangatoshokanz/src/eu/kanade/tachiyomi/extension/ja/mangatoshokanz/Scramble.kt:3 |
| src/ja/mangaupjapan | ja | 697820552173578283 |  |  | manual | unresolved_selectors | src/ja/mangaupjapan/src/eu/kanade/tachiyomi/extension/ja/mangaupjapan/MangaUpJapan.kt:8 |
| src/ja/mangazegra | ja | 1066937743995646358 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/mechacomic | ja | 4109851891728963895 |  |  | blocked | blocked_image_crypto | src/ja/mechacomic/src/eu/kanade/tachiyomi/extension/ja/mechacomic/ImageInterceptor.kt:3 |
| src/ja/miuraw | ja | 7950551186567193810 |  | transpiled | passed |  | src/ja/miuraw |
| src/ja/mokuro | ja | 3707487231227345638 |  |  | manual | custom_interceptor_or_protocol | src/ja/mokuro/src/eu/kanade/tachiyomi/extension/ja/mokuro/CbzInterceptor.kt:7 |
| src/ja/momonga | ja | 5332628982027198645 |  |  | manual | unresolved_selectors | src/ja/momonga/src/eu/kanade/tachiyomi/extension/ja/momonga/MomonGA.kt:7 |
| src/ja/musicbookjp | ja | 4867228037042567585 |  |  | blocked | native_bitmap_descramble | src/ja/musicbookjp/src/eu/kanade/tachiyomi/extension/ja/musicbookjp/ImageInterceptor.kt:3 |
| src/ja/namicomic | ja | 1860491637286237325 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/nicomanga | ja | 5680590515266301834 |  |  | manual | unresolved_search_request | src/ja/nicomanga/src/eu/kanade/tachiyomi/extension/ja/nicomanga/Nicomanga.kt:9 |
| src/ja/nicovideoseiga | ja | 1452408892924080686 |  |  | blocked | blocked_image_crypto | src/ja/nicovideoseiga/src/eu/kanade/tachiyomi/extension/ja/nicovideoseiga/NicovideoSeiga.kt:167 |
| src/ja/nihonkuni | ja | 3811800324362294701 | fmreader |  | manual | custom_kotlin_override | src/ja/nihonkuni/src/eu/kanade/tachiyomi/extension/ja/nihonkuni/NihonKuni.kt:101 |
| src/ja/nikkangecchan | ja | 5200293225675847390 |  |  | manual | unresolved_search_request | src/ja/nikkangecchan/src/eu/kanade/tachiyomi/extension/ja/nikkangecchan/Nikkangecchan.kt:7 |
| src/ja/nukibooks | ja | 5179763109109786309 |  |  | manual | unresolved_search_request | src/ja/nukibooks/src/eu/kanade/tachiyomi/extension/ja/nukibooks/NukiBooks.kt:7 |
| src/ja/ohtawebcomic | ja | 1056568527385317039 |  |  | blocked | blocked_bitmap_drm | src/ja/ohtawebcomic/src/eu/kanade/tachiyomi/extension/ja/ohtawebcomic/OhtaWebComic.kt:5 |
| src/ja/ourfeel | ja | 783189652313877732 | gigaviewer |  | blocked | native_bitmap_descramble | lib-multisrc/gigaviewer/src/eu/kanade/tachiyomi/multisrc/gigaviewer/ImageInterceptor.kt:3 |
| src/ja/pashup | ja | 4500173675620672840 |  |  | blocked | blocked_bitmap_drm | src/ja/pashup/src/eu/kanade/tachiyomi/extension/ja/pashup/PashUp.kt:8 |
| src/ja/piacomic | ja | 2932724617903419016 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/piccoma | ja | 7159690625157327655 |  |  | blocked | native_bitmap_descramble | src/ja/piccoma/src/eu/kanade/tachiyomi/extension/ja/piccoma/ImageInterceptor.kt:3 |
| src/ja/piecomics | ja | 8591257649902401345 |  |  | blocked | blocked_bitmap_drm | src/ja/piecomics/src/eu/kanade/tachiyomi/extension/ja/piecomics/PieComics.kt:5 |
| src/ja/pixivcomic | ja | 2937751339618832603 |  |  | blocked | native_bitmap_descramble | src/ja/pixivcomic/src/eu/kanade/tachiyomi/extension/ja/pixivcomic/GridShuffleInterceptor.kt:3 |
| src/ja/raw1001 | ja | 3349575794425308347 | liliana | multisrc | passed |  | src/ja/raw1001 |
| src/ja/raw18 | ja | 2238636513447052332 | wpcomics |  | manual | custom_kotlin_override | src/ja/raw18/src/eu/kanade/tachiyomi/extension/ja/raw18/Raw18.kt:35 |
| src/ja/rawbaka | ja | 6022634600056613514 |  |  | blocked | native_bitmap_descramble | src/ja/rawbaka/src/eu/kanade/tachiyomi/extension/ja/rawbaka/RawBaka.kt:3 |
| src/ja/rawdevartart | ja | 3401714773439070137 | rawspa | multisrc | passed |  | src/ja/rawdevartart |
| src/ja/rawfree | ja | 4472902231671437294 | zing |  | manual | unsupported_theme | src/ja/rawfree/build.gradle.kts:11 |
| src/ja/rawinu | ja | 7788489411010171607 | fmreader |  | manual | custom_kotlin_override | src/ja/rawinu/src/eu/kanade/tachiyomi/extension/ja/rawinu/RawINU.kt:15 |
| src/ja/rawkuma | ja | 5746834068092446709 | natsuid |  | manual | unsupported_theme | src/ja/rawkuma/build.gradle.kts:11 |
| src/ja/rawlazy | ja | 688727597644760193 | zing |  | manual | unsupported_theme | src/ja/rawlazy/build.gradle.kts:11 |
| src/ja/rawlh | ja | 7595224096258102519 | fmreader |  | manual | custom_kotlin_override | src/ja/rawlh/src/eu/kanade/tachiyomi/extension/ja/rawlh/WeLoveManga.kt:17 |
| src/ja/rawotaku | ja | 7370546749583817262 | mangareader | multisrc | passed |  | src/ja/rawotaku |
| src/ja/rawsakura | ja | 3101702738832986286 | rawspa | multisrc | passed |  | src/ja/rawsakura |
| src/ja/rawuwu | ja | 2270841189174019045 | rawspa | multisrc | passed |  | src/ja/rawuwu |
| src/ja/readerstore | ja | 424606783143704524 |  |  | blocked | native_bitmap_descramble | src/ja/readerstore/src/eu/kanade/tachiyomi/extension/ja/readerstore/ImageInterceptor.kt:3 |
| src/ja/rimacomiplus | ja | 8784054084293367959 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/senmanga | ja | 7715542271185249444 |  |  | manual | unresolved_json_mapping | src/ja/senmanga/src/eu/kanade/tachiyomi/extension/ja/senmanga/SenManga.kt:7 |
| src/ja/shonenjumpplus | ja | 5161357527629843269 | gigaviewer |  | blocked | native_bitmap_descramble | lib-multisrc/gigaviewer/src/eu/kanade/tachiyomi/multisrc/gigaviewer/ImageInterceptor.kt:3 |
| src/ja/sokuyomi | ja | 3115293328774708452 |  |  | blocked | native_bitmap_descramble | src/ja/sokuyomi/src/eu/kanade/tachiyomi/extension/ja/sokuyomi/ImageInterceptor.kt:3 |
| src/ja/soraraw | ja | 8499664924001897518 |  |  | blocked | native_bitmap_descramble | src/ja/soraraw/src/eu/kanade/tachiyomi/extension/ja/soraraw/SoraRaw.kt:3 |
| src/ja/spoilerplus | ja | 4216341778311199267 |  |  | blocked | native_bitmap_descramble | src/ja/spoilerplus/src/eu/kanade/tachiyomi/extension/ja/spoilerplus/ImageInterceptor.kt:3 |
| src/ja/sugocomics | ja | 4036523004624942398 |  |  | blocked | blocked_bitmap_drm | src/ja/sugocomics/src/eu/kanade/tachiyomi/extension/ja/sugocomics/SugoComics.kt:8 |
| src/ja/sundaywebevery | ja | 8083066303045184316 | gigaviewer |  | blocked | native_bitmap_descramble | lib-multisrc/gigaviewer/src/eu/kanade/tachiyomi/multisrc/gigaviewer/ImageInterceptor.kt:3 |
| src/ja/syosetuunoriginal | ja | 8514446185563987313 | zing |  | manual | unsupported_theme | src/ja/syosetuunoriginal/build.gradle.kts:11 |
| src/ja/takecomic | ja | 5158991361251014104 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/tonarinoyoungjump | ja | 5726629019734498294 | gigaviewer |  | blocked | native_bitmap_descramble | lib-multisrc/gigaviewer/src/eu/kanade/tachiyomi/multisrc/gigaviewer/ImageInterceptor.kt:3 |
| src/ja/torchcomics | ja | 1835566331167834452 |  |  | manual | unresolved_selectors | src/ja/torchcomics/src/eu/kanade/tachiyomi/extension/ja/torchcomics/TorchComics.kt:7 |
| src/ja/twi4 | ja | 493846804748918744 |  |  | manual | unresolved_search_request | src/ja/twi4/src/eu/kanade/tachiyomi/extension/ja/twi4/Twi4.kt:7 |
| src/ja/unext | ja | 1896940876613282856 |  |  | blocked | blocked_image_crypto | src/ja/unext/src/eu/kanade/tachiyomi/extension/ja/unext/ImageInterceptor.kt:19 |
| src/ja/welovemangaone | ja | 1647179844716143786 | fmreader |  | manual | custom_kotlin_override | src/ja/welovemangaone/src/eu/kanade/tachiyomi/extension/ja/welovemangaone/Love4u.kt:21 |
| src/ja/yanmaga | ja | 2126618372106431410 |  |  | blocked | blocked_bitmap_drm | src/ja/yanmaga/src/eu/kanade/tachiyomi/extension/ja/yanmaga/Yanmaga.kt:8 |
| src/ja/yanmaga | ja | 2227240489801599645 |  |  | blocked | blocked_bitmap_drm | src/ja/yanmaga/src/eu/kanade/tachiyomi/extension/ja/yanmaga/Yanmaga.kt:8 |
| src/ja/ynjn | ja | 3322701627784242064 |  |  | blocked | native_bitmap_descramble | src/ja/ynjn/src/eu/kanade/tachiyomi/extension/ja/ynjn/ImageInterceptor.kt:3 |
| src/ja/yomonga | ja | 7561635982432447429 |  |  | blocked | blocked_bitmap_drm | src/ja/yomonga/src/eu/kanade/tachiyomi/extension/ja/yomonga/Yomonga.kt:7 |
| src/ja/younganimal | ja | 3590997004623427971 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/youngchampion | ja | 162182610453532778 | comiciviewer |  | blocked | native_bitmap_descramble | lib-multisrc/comiciviewer/src/eu/kanade/tachiyomi/multisrc/comiciviewer/ImageInterceptor.kt:3 |
| src/ja/zebrack | ja | 1426538841423697673 |  |  | blocked | blocked_webview | src/ja/zebrack/src/eu/kanade/tachiyomi/extension/ja/zebrack/Zebrack.kt:363 |
| src/ja/zenon | ja | 5353704886651317926 | gigaviewer |  | blocked | native_bitmap_descramble | lib-multisrc/gigaviewer/src/eu/kanade/tachiyomi/multisrc/gigaviewer/ImageInterceptor.kt:3 |
| src/ja/zerosumonline | ja | 8525996702535864887 |  |  | manual | custom_interceptor_or_protocol | src/ja/zerosumonline/src/eu/kanade/tachiyomi/extension/ja/zerosumonline/ZerosumOnline.kt:9 |
| src/ko/blacktoon | ko | 7080800841003944426 |  |  | manual | unresolved_search_request | src/ko/blacktoon/src/eu/kanade/tachiyomi/extension/ko/blacktoon/BlackToon.kt:7 |
| src/ko/cookmana | ko | 661147347145612262 |  |  | manual | custom_interceptor_or_protocol | src/ko/cookmana/src/eu/kanade/tachiyomi/extension/ko/cookmana/Cookmana.kt:8 |
| src/ko/ddtoon | ko | 3214063971846857394 |  |  | manual | unresolved_selectors | src/ko/ddtoon/src/eu/kanade/tachiyomi/extension/ko/ddtoon/DDToon.kt:7 |
| src/ko/goodtoon | ko | 2738031143723682744 | madara |  | manual | custom_kotlin_override | src/ko/goodtoon/src/eu/kanade/tachiyomi/extension/ko/goodtoon/GoodToon.kt:68 |
| src/ko/jjaptoon | ko | 6220307967993008309 |  | transpiled | passed |  | src/ko/jjaptoon |
| src/ko/lezhincomics | ko | 6777756406329960485 |  |  | blocked | native_bitmap_descramble | src/ko/lezhincomics/src/eu/kanade/tachiyomi/extension/ko/lezhincomics/LezhinComics.kt:3 |
| src/ko/manga24 | ko | 2034918512313279170 | madara | multisrc | passed |  | src/ko/manga24 |
| src/ko/mangatoki | ko | 4508536222287686857 |  |  | manual | unresolved_search_request | src/ko/mangatoki/src/eu/kanade/tachiyomi/extension/ko/mangatoki/Mangatoki.kt:7 |
| src/ko/marumaru | ko | 1775448326421741690 |  |  | manual | unresolved_search_request | src/ko/marumaru/src/eu/kanade/tachiyomi/extension/ko/marumaru/Marumaru.kt:7 |
| src/ko/nameetoon | ko | 8343211685102156529 |  |  | manual | unresolved_search_request | src/ko/nameetoon/src/eu/kanade/tachiyomi/extension/ko/nameetoon/NameeToon.kt:8 |
| src/ko/navercomic | ko | 1311262507446028482 |  |  | manual | unresolved_search_request | src/ko/navercomic/src/eu/kanade/tachiyomi/extension/ko/navercomic/NaverComic.kt:7 |
| src/ko/navercomic | ko | 3983114856627782141 |  |  | manual | unresolved_search_request | src/ko/navercomic/src/eu/kanade/tachiyomi/extension/ko/navercomic/NaverComic.kt:7 |
| src/ko/navercomic | ko | 4487676425355815867 |  |  | manual | unresolved_search_request | src/ko/navercomic/src/eu/kanade/tachiyomi/extension/ko/navercomic/NaverComic.kt:7 |
| src/ko/newxtoon | ko | 1562897350957827542 |  |  | manual | unresolved_selectors | src/ko/newxtoon/src/eu/kanade/tachiyomi/extension/ko/newxtoon/Newxtoon.kt:8 |
| src/ko/pandatoons | ko | 5549546483135185817 |  |  | manual | unresolved_search_request | src/ko/pandatoons/src/eu/kanade/tachiyomi/extension/ko/pandatoons/PandaToons.kt:7 |
| src/ko/rawdex | ko | 7981220701421282731 |  | transpiled | passed |  | src/ko/rawdex |
| src/ko/ridibooks | ko | 5486336157341144793 |  |  | manual | custom_interceptor_or_protocol | src/ko/ridibooks/src/eu/kanade/tachiyomi/extension/ko/ridibooks/Ridibooks.kt:8 |
| src/ko/sbxh | ko | 5836877907605844302 |  |  | blocked | blocked_webview | src/ko/sbxh/src/eu/kanade/tachiyomi/extension/ko/sbxh/Newtoki.kt:161 |
| src/ko/toon11 | ko | 8796296375202334266 |  |  | manual | custom_interceptor_or_protocol | src/ko/toon11/src/eu/kanade/tachiyomi/extension/ko/toon11/Toon11.kt:8 |
| src/ko/toonkor | ko | 6596496791271983268 |  |  | manual | unresolved_search_request | src/ko/toonkor/src/eu/kanade/tachiyomi/extension/ko/toonkor/Toonkor.kt:9 |
| src/ko/wolfdotcom | ko | 5583626852311652499 |  |  | manual | unresolved_search_request | src/ko/wolfdotcom/src/eu/kanade/tachiyomi/extension/ko/wolfdotcom/Wolf.kt:8 |
| src/ko/wolfdotcom | ko | 7074060458114951398 |  |  | manual | unresolved_search_request | src/ko/wolfdotcom/src/eu/kanade/tachiyomi/extension/ko/wolfdotcom/Wolf.kt:8 |
| src/ko/wolfdotcom | ko | 4225505094399546613 |  |  | manual | unresolved_search_request | src/ko/wolfdotcom/src/eu/kanade/tachiyomi/extension/ko/wolfdotcom/Wolf.kt:8 |
| src/pt/acervohentai | pt-BR | 381670977542268077 | madara | multisrc | passed |  | src/pt/acervohentai |
| src/pt/akaitomangas | pt-BR | 2836576732412182275 |  |  | manual | unresolved_search_request | src/pt/akaitomangas/src/eu/kanade/tachiyomi/extension/pt/akaitomangas/AkaitoMangas.kt:8 |
| src/pt/amuy | pt-BR | 5257426184455231951 | madara | multisrc | passed |  | src/pt/amuy |
| src/pt/animexnovel | pt-BR | 3639622845750368999 |  |  | manual | custom_post_body | src/pt/animexnovel/src/eu/kanade/tachiyomi/extension/pt/animexnovel/AnimeXNovel.kt:10 |
| src/pt/animy | pt-BR | 4704251131541894836 |  |  | manual | unresolved_search_request | src/pt/animy/src/eu/kanade/tachiyomi/extension/pt/animy/Animy.kt:7 |
| src/pt/apecomics | pt-BR | 4475020039832513819 | mangawork |  | manual | unsupported_theme | src/pt/apecomics/build.gradle.kts:11 |
| src/pt/apenasumafa | pt-BR | 6897166867127039489 | zeistmanga | multisrc | passed |  | src/pt/apenasumafa |
| src/pt/argoscomics | pt-BR | 2731562656488805764 |  |  | manual | custom_interceptor_or_protocol | src/pt/argoscomics/src/eu/kanade/tachiyomi/extension/pt/argoscomics/ArgosComics.kt:10 |
| src/pt/argosscan | pt-BR | 7330216215852925244 |  |  | manual | custom_interceptor_or_protocol | src/pt/argosscan/src/eu/kanade/tachiyomi/extension/pt/argosscan/ArgosScan.kt:7 |
| src/pt/arthurscan | pt-BR | 1641160681602874924 | madara | multisrc | passed |  | src/pt/arthurscan |
| src/pt/astratoons | pt-BR | 551908063793499841 |  |  | manual | unresolved_search_request | src/pt/astratoons/src/eu/kanade/tachiyomi/extension/pt/astratoons/Astratoons.kt:8 |
| src/pt/bakai | pt-BR | 1652448748031658277 |  |  | manual | unresolved_selectors | src/pt/bakai/src/eu/kanade/tachiyomi/extension/pt/bakai/Bakai.kt:7 |
| src/pt/baozinho | pt-BR | 3067506059118108232 |  |  | manual | custom_interceptor_or_protocol | src/pt/baozinho/src/eu/kanade/tachiyomi/extension/pt/baozinho/Baozinho.kt:15 |
| src/pt/bendezomnihero | pt | 4869303402178317312 |  |  | manual | unresolved_search_request | src/pt/bendezomnihero/src/eu/kanade/tachiyomi/extension/pt/bendezomnihero/BenDezOmniHero.kt:8 |
| src/pt/blackoutcomics | pt-BR | 4905303791571172293 |  |  | manual | unresolved_search_request | src/pt/blackoutcomics/src/eu/kanade/tachiyomi/extension/pt/blackoutcomics/BlackoutComics.kt:9 |
| src/pt/blackparadise | pt-BR | 2549555394338633680 | madara | multisrc | passed |  | src/pt/blackparadise |
| src/pt/blitztoons | pt-BR | 2916575821827748941 |  |  | blocked | blocked_webview | src/pt/blitztoons/src/eu/kanade/tachiyomi/extension/pt/blitztoons/BlitzToons.kt:98 |
| src/pt/borutoexplorer | pt-BR | 2962682340286299668 | madara | multisrc | passed |  | src/pt/borutoexplorer |
| src/pt/brasilhentai | pt-BR | 8020430975962445741 |  |  | manual | unresolved_selectors | src/pt/brasilhentai/src/eu/kanade/tachiyomi/extension/pt/brasilhentai/BrasilHentai.kt:8 |
| src/pt/brscans | pt-BR | 1420003550573697308 |  |  | manual | unresolved_json_mapping | src/pt/brscans/src/eu/kanade/tachiyomi/extension/pt/brscans/BRScans.kt:7 |
| src/pt/bryaoi | pt-BR | 3480299458405323329 |  | transpiled | passed |  | src/pt/bryaoi |
| src/pt/cafecomyaoi | pt-BR | 340055543197648554 | madara | multisrc | passed |  | src/pt/cafecomyaoi |
| src/pt/cerisescans | pt-BR | 6986357795598884919 |  |  | manual | unresolved_search_request | src/pt/cerisescans/src/eu/kanade/tachiyomi/extension/pt/cerisescans/CeriseScan.kt:9 |
| src/pt/covenscan | pt-BR | 5558728935088189480 | madara | multisrc | passed |  | src/pt/covenscan |
| src/pt/dropescan | pt-BR | 7529658920665636296 |  |  | manual | unresolved_search_request | src/pt/dropescan/src/eu/kanade/tachiyomi/extension/pt/dropescan/DropeScan.kt:8 |
| src/pt/duoscans | pt-BR | 5738568067614123099 | zeistmanga | multisrc | passed |  | src/pt/duoscans |
| src/pt/egotoons | pt-BR | 4749792168996703143 |  |  | manual | unresolved_search_request | src/pt/egotoons/src/eu/kanade/tachiyomi/extension/pt/egotoons/EgoToons.kt:8 |
| src/pt/euphoriascan | pt-BR | 6045078216682014867 | madara | multisrc | passed |  | src/pt/euphoriascan |
| src/pt/exhentainetbr | pt-BR | 1408140394859123923 |  |  | manual | unresolved_search_request | src/pt/exhentainetbr/src/eu/kanade/tachiyomi/extension/pt/exhentainetbr/ExHentaiNetBR.kt:9 |
| src/pt/fenixproject | pt-BR | 8852449878379679769 |  | transpiled | passed |  | src/pt/fenixproject |
| src/pt/fleurblanche | pt-BR | 2748000026130339026 | madara |  | manual | custom_kotlin_override | src/pt/fleurblanche/src/eu/kanade/tachiyomi/extension/pt/fleurblanche/FleurBlanche.kt:13 |
| src/pt/fliptru | pt-BR | 4098680004758739934 |  |  | manual | unresolved_search_request | src/pt/fliptru/src/eu/kanade/tachiyomi/extension/pt/fliptru/Fliptru.kt:7 |
| src/pt/flowermanga | pt-BR | 2421010180391442293 | madara | multisrc | passed |  | src/pt/flowermanga |
| src/pt/funktoon | pt-BR | 104093783822687912 |  |  | blocked | blocked_webview | src/pt/funktoon/src/eu/kanade/tachiyomi/extension/pt/funktoon/Funktoon.kt:113 |
| src/pt/galaxscanlator | pt-BR | 5553519415877811746 | zeistmanga |  | manual | unsupported_crypto_flow | src/pt/galaxscanlator/src/eu/kanade/tachiyomi/extension/pt/galaxscanlator/GalaxScanlator.kt:1 |
| src/pt/geasscomics | pt-BR | 7839519253265657488 |  |  | manual | unresolved_search_request | src/pt/geasscomics/src/eu/kanade/tachiyomi/extension/pt/geasscomics/GeassComics.kt:11 |
| src/pt/gibiverso | pt-BR | 914684616241414532 |  |  | manual | custom_interceptor_or_protocol | src/pt/gibiverso/src/eu/kanade/tachiyomi/extension/pt/gibiverso/Gibiverso.kt:14 |
| src/pt/hanmokkuscan | pt-BR | 2374282752350973310 | zeistmanga | multisrc | passed |  | src/pt/hanmokkuscan |
| src/pt/hentaicomics | pt | 5674532035279095345 |  |  | manual | unresolved_selectors | src/pt/hentaicomics/src/eu/kanade/tachiyomi/extension/pt/hentaicomics/HentaiComics.kt:7 |
| src/pt/hentaidatia | pt-BR | 4905141450496874891 |  |  | manual | unresolved_search_request | src/pt/hentaidatia/src/eu/kanade/tachiyomi/extension/pt/hentaidatia/HentaiDaTia.kt:7 |
| src/pt/hentaifusion | pt | 5510466202623942394 |  |  | manual | unresolved_search_request | src/pt/hentaifusion/src/eu/kanade/tachiyomi/extension/pt/hentaifusion/HentaiFusion.kt:7 |
| src/pt/hentaikai | pt | 8041889466081243774 |  |  | manual | unresolved_search_request | src/pt/hentaikai/src/eu/kanade/tachiyomi/extension/pt/hentaikai/HentaiKai.kt:8 |
| src/pt/hentaiseason | pt-BR | 28629678708276 | gattsu | multisrc | passed |  | src/pt/hentaiseason |
| src/pt/hentaiteca | pt-BR | 5744105605190975461 | madara | multisrc | passed |  | src/pt/hentaiteca |
| src/pt/hentaitecanet | pt-BR | 275884630511919537 | madara |  | manual | custom_kotlin_override | src/pt/hentaitecanet/src/eu/kanade/tachiyomi/extension/pt/hentaitecanet/HentaiTecaNet.kt:55 |
| src/pt/hentaitokyo | pt-BR | 7059984733794571635 | gattsu | multisrc | passed |  | src/pt/hentaitokyo |
| src/pt/hentaiyaoi | pt-BR | 6995004880331021153 |  |  | manual | unresolved_search_request | src/pt/hentaiyaoi/src/eu/kanade/tachiyomi/extension/pt/hentaiyaoi/HentaiYaoi.kt:7 |
| src/pt/hipercool | pt-BR | 2379514871370953957 | hiper |  | blocked | blocked_webview | lib-multisrc/hiper/src/eu/kanade/tachiyomi/multisrc/hiper/Hiper.kt:225 |
| src/pt/hipertoon | pt-BR | 977626289899996655 | hiper |  | blocked | blocked_webview | lib-multisrc/hiper/src/eu/kanade/tachiyomi/multisrc/hiper/Hiper.kt:225 |
| src/pt/horahentai | pt-BR | 542325806354392983 |  |  | manual | unresolved_search_request | src/pt/horahentai/src/eu/kanade/tachiyomi/extension/pt/horahentai/HoraHentai.kt:9 |
| src/pt/hotcabaretscan | pt-BR | 8778000927023046626 | madara |  | manual | custom_kotlin_override | src/pt/hotcabaretscan/src/eu/kanade/tachiyomi/extension/pt/hotcabaretscan/HotCabaretScan.kt:6 |
| src/pt/hqdesexo | pt-BR | 856181348034023716 |  |  | manual | unresolved_search_request | src/pt/hqdesexo/src/eu/kanade/tachiyomi/extension/pt/hqdesexo/HqDeSexo.kt:9 |
| src/pt/hqnow | pt-BR | 1639829368022947378 |  |  | manual | custom_interceptor_or_protocol | src/pt/hqnow/src/eu/kanade/tachiyomi/extension/pt/hqnow/HQNow.kt:8 |
| src/pt/huntersscans | pt-BR | 7310576253330700902 | madara |  | manual | custom_kotlin_override | src/pt/huntersscans/src/eu/kanade/tachiyomi/extension/pt/huntersscans/HuntersScans.kt:21 |
| src/pt/imperiodabritannia | pt-BR | 7355004027880350247 | mangotheme | multisrc | passed |  | src/pt/imperiodabritannia |
| src/pt/inkapk | pt-BR | 8541224312340631016 | madara | multisrc | passed |  | src/pt/inkapk |
| src/pt/instahentai | pt-BR | 7005133773025256564 |  |  | manual | unresolved_search_request | src/pt/instahentai/src/eu/kanade/tachiyomi/extension/pt/instahentai/Instahentai.kt:8 |
| src/pt/kamisamaexplorer | pt-BR | 5221484950287110636 | madara | multisrc | passed |  | src/pt/kamisamaexplorer |
| src/pt/karikari | pt-BR | 7314811139529752687 |  |  | manual | custom_interceptor_or_protocol | src/pt/karikari/src/eu/kanade/tachiyomi/extension/pt/karikari/KariKari.kt:7 |
| src/pt/kuromangas | pt-BR | 73579729889528478 |  |  | manual | unsupported_crypto_flow | src/pt/kuromangas/src/eu/kanade/tachiyomi/extension/pt/kuromangas/Decryptor.kt:16 |
| src/pt/lapkzone | pt-BR | 2486730738614814870 |  |  | manual | unresolved_search_request | src/pt/lapkzone/src/eu/kanade/tachiyomi/extension/pt/lapkzone/Lapkzone.kt:8 |
| src/pt/leitordemangas | pt-BR | 7503746561325156612 | aurora |  | manual | access_challenge | src/pt/leitordemangas/src/eu/kanade/tachiyomi/extension/pt/leitordemangas/LeitorDeMangas.kt:1 |
| src/pt/leitorreverse | pt-BR | 3373598802026857820 | zeistmanga | multisrc | passed |  | src/pt/leitorreverse |
| src/pt/leituramanga | pt-BR | 1445343849143422351 |  |  | manual | custom_interceptor_or_protocol | src/pt/leituramanga/src/eu/kanade/tachiyomi/extension/pt/leituramanga/LeituraManga.kt:8 |
| src/pt/ler999 | pt-BR | 11864058740306611 | zeistmanga | multisrc | passed |  | src/pt/ler999 |
| src/pt/littletyrant | pt-BR | 4886334142812146511 | madara |  | blocked | native_bitmap_descramble | src/pt/littletyrant/src/eu/kanade/tachiyomi/extension/pt/littletyrant/ImageDecoderInterceptor.kt:3 |
| src/pt/lycantoons | pt-BR | 9117178890425713139 |  |  | manual | custom_post_body | src/pt/lycantoons/src/eu/kanade/tachiyomi/extension/pt/lycantoons/LycanToons.kt:9 |
| src/pt/maidscan | pt-BR | 7624757094973334315 | greenshit |  | manual | unsupported_theme | src/pt/maidscan/build.gradle.kts:11 |
| src/pt/mangadash | pt-BR | 4579000402227688678 |  |  | blocked | native_bitmap_descramble | src/pt/mangadash/src/eu/kanade/tachiyomi/extension/pt/mangadash/MangaDash.kt:5 |
| src/pt/mangaflix | pt-BR | 6813136769153267900 |  |  | manual | unresolved_json_mapping | src/pt/mangaflix/src/eu/kanade/tachiyomi/extension/pt/mangaflix/MangaFlix.kt:8 |
| src/pt/mangalivre | pt-BR | 2834885536325274328 |  |  | manual | custom_interceptor_or_protocol | src/pt/mangalivre/src/eu/kanade/tachiyomi/extension/pt/mangalivre/MangaLivre.kt:13 |
| src/pt/mangalivreblog | pt-BR | 588678420372440028 |  | transpiled | passed |  | src/pt/mangalivreblog |
| src/pt/mangalivreto | pt-BR | 1281902081932329042 | madara | multisrc | passed |  | src/pt/mangalivreto |
| src/pt/manganyx | pt-BR | 5545056451990986567 | aurora |  | manual | access_challenge | src/pt/manganyx/src/eu/kanade/tachiyomi/extension/pt/manganyx/MangaNYX.kt:1 |
| src/pt/mangaonline | pt-BR | 2253598980094211710 |  |  | manual | unresolved_search_request | src/pt/mangaonline/src/eu/kanade/tachiyomi/extension/pt/mangaonline/MangaOnline.kt:8 |
| src/pt/mangasbrasuka | pt-BR | 9021069622172695017 | aurora |  | manual | access_challenge | src/pt/mangasbrasuka/src/eu/kanade/tachiyomi/extension/pt/mangasbrasuka/MangasBrasuka.kt:1 |
| src/pt/mangastop | pt-BR | 924359643993288771 |  |  | manual | unresolved_search_request | src/pt/mangastop/src/eu/kanade/tachiyomi/extension/pt/mangastop/MangaStop.kt:9 |
| src/pt/mangeek | pt-BR | 5624034369916310706 |  |  | manual | unresolved_search_request | src/pt/mangeek/src/eu/kanade/tachiyomi/extension/pt/mangeek/ManGeek.kt:9 |
| src/pt/mangotoons | pt-BR | 8989984812354857153 |  |  | manual | unresolved_search_request | src/pt/mangotoons/src/eu/kanade/tachiyomi/extension/pt/mangotoons/MangoToons.kt:8 |
| src/pt/manhastro | pt-BR | 5123733616022476906 |  |  | manual | unresolved_search_request | src/pt/manhastro/src/eu/kanade/tachiyomi/extension/pt/manhastro/Manhastro.kt:11 |
| src/pt/mediocretoons | pt-BR | 6774658952974641159 |  |  | manual | custom_interceptor_or_protocol | src/pt/mediocretoons/src/eu/kanade/tachiyomi/extension/pt/mediocretoons/MediocreToons.kt:13 |
| src/pt/megahentai | pt-BR | 6293316436960053544 |  |  | manual | unresolved_search_request | src/pt/megahentai/src/eu/kanade/tachiyomi/extension/pt/megahentai/MegaHentai.kt:9 |
| src/pt/minitwoscan | pt-BR | 8959585632192744096 | madara | multisrc | passed |  | src/pt/minitwoscan |
| src/pt/montetai | pt-BR | 7427054289018024291 |  |  | manual | unresolved_search_request | src/pt/montetai/src/eu/kanade/tachiyomi/extension/pt/montetai/MonteTai.kt:8 |
| src/pt/mrtenzus | pt-BR | 4272456161813617008 | madara | multisrc | passed |  | src/pt/mrtenzus |
| src/pt/mugiwarasoficial | pt-BR | 5560103996308474844 | aurora |  | manual | access_challenge | src/pt/mugiwarasoficial/src/eu/kanade/tachiyomi/extension/pt/mugiwarasoficial/MugiwarasOficial.kt:1 |
| src/pt/muitohentai | pt-BR | 1062606379654091909 |  |  | manual | custom_page_logic | src/pt/muitohentai/src/eu/kanade/tachiyomi/extension/pt/muitohentai/MuitoHentai.kt:8 |
| src/pt/mundohentai | pt-BR | 141171756957474060 |  |  | manual | unresolved_search_request | src/pt/mundohentai/src/eu/kanade/tachiyomi/extension/pt/mundohentai/MundoHentai.kt:9 |
| src/pt/nebulosascan | pt-BR | 1410750574939174515 | madara | multisrc | passed |  | src/pt/nebulosascan |
| src/pt/nexusmangas | pt-BR | 3647960912061862872 |  |  | manual | custom_interceptor_or_protocol | src/pt/nexusmangas/src/eu/kanade/tachiyomi/extension/pt/nexusmangas/NexusMangas.kt:10 |
| src/pt/ninjascan | pt-BR | 4392067503694697213 | madara | multisrc | passed |  | src/pt/ninjascan |
| src/pt/nocturnesummer | pt-BR | 5501311187877950699 | madara | multisrc | passed |  | src/pt/nocturnesummer |
| src/pt/noindexscan | pt-BR | 987786689720213769 | madara |  | manual | custom_kotlin_override | src/pt/noindexscan/src/eu/kanade/tachiyomi/extension/pt/noindexscan/HanamiHeaven.kt:65 |
| src/pt/onereader | pt-BR | 5026351287650198434 |  |  | blocked | blocked_image_crypto | src/pt/onereader/src/eu/kanade/tachiyomi/extension/pt/onereader/OneReader.kt:300 |
| src/pt/pandasuki | pt-BR | 831719512603467994 |  |  | manual | unresolved_search_request | src/pt/pandasuki/src/eu/kanade/tachiyomi/extension/pt/pandasuki/PandaSuki.kt:7 |
| src/pt/pinkrosa | pt-BR | 8456404960509331854 | zeistmanga | multisrc | passed |  | src/pt/pinkrosa |
| src/pt/pinkseaunicorn | pt-BR | 2541069900188080676 | madara |  | manual | custom_kotlin_override | src/pt/pinkseaunicorn/src/eu/kanade/tachiyomi/extension/pt/pinkseaunicorn/PinkSeaUnicorn.kt:6 |
| src/pt/pizzariascan | pt-BR | 3359822911747375789 | mangawork |  | manual | unsupported_theme | src/pt/pizzariascan/build.gradle.kts:11 |
| src/pt/plumacomics | pt-BR | 7420625896970441024 |  |  | manual | unresolved_search_request | src/pt/plumacomics/src/eu/kanade/tachiyomi/extension/pt/plumacomics/PlumaComics.kt:9 |
| src/pt/pointzerotoons | pt-BR | 2210021497257492329 |  |  | manual | unresolved_search_request | src/pt/pointzerotoons/src/eu/kanade/tachiyomi/extension/pt/pointzerotoons/PointZeroToons.kt:9 |
| src/pt/portalyaoi | pt-BR | 3275945866985875190 | madara | multisrc | passed |  | src/pt/portalyaoi |
| src/pt/quadrinhosdesexo | pt-BR | 3633164010012574936 |  |  | manual | unresolved_search_request | src/pt/quadrinhosdesexo/src/eu/kanade/tachiyomi/extension/pt/quadrinhosdesexo/QuadrinhosDeSexo.kt:8 |
| src/pt/randomscan | pt-BR | 1108163814448330624 |  |  | blocked | blocked_bitmap_drm | src/pt/randomscan/src/eu/kanade/tachiyomi/extension/pt/randomscan/PageDecoder.kt:6 |
| src/pt/remangas | pt-BR | 7462657023971681136 |  |  | manual | custom_interceptor_or_protocol | src/pt/remangas/src/eu/kanade/tachiyomi/extension/pt/remangas/NoxManga.kt:8 |
| src/pt/revistasequadrinhos | pt | 1455091782657313638 |  |  | manual | unresolved_selectors | src/pt/revistasequadrinhos/src/eu/kanade/tachiyomi/extension/pt/revistasequadrinhos/RevistasEQuadrinhos.kt:8 |
| src/pt/rfdragonscan | pt-BR | 3492404357721425345 |  |  | manual | custom_interceptor_or_protocol | src/pt/rfdragonscan/src/eu/kanade/tachiyomi/extension/pt/rfdragonscan/RFDragonScan.kt:8 |
| src/pt/risentoons | pt-BR | 4905131080278546043 |  |  | manual | unresolved_search_request | src/pt/risentoons/src/eu/kanade/tachiyomi/extension/pt/risentoons/Risentoons.kt:8 |
| src/pt/roxinha | pt-BR | 3961079268907869519 |  |  | manual | custom_interceptor_or_protocol | src/pt/roxinha/src/eu/kanade/tachiyomi/extension/pt/roxinha/Roxinha.kt:8 |
| src/pt/saikaiscan | pt-BR | 273341846992513187 |  |  | manual | unresolved_search_request | src/pt/saikaiscan/src/eu/kanade/tachiyomi/extension/pt/saikaiscan/SaikaiScan.kt:7 |
| src/pt/sakuramangas | pt-BR | 5312747352055987615 |  |  | blocked | blocked_webview | src/pt/sakuramangas/src/eu/kanade/tachiyomi/extension/pt/sakuramangas/SitePages.kt:77 |
| src/pt/shiraiscans | pt-BR | 8366859060427643716 |  |  | manual | unresolved_search_request | src/pt/shiraiscans/src/eu/kanade/tachiyomi/extension/pt/shiraiscans/ShiraiScans.kt:6 |
| src/pt/spectralscan | pt-BR | 5304928452449566995 |  |  | manual | unsupported_crypto_flow | src/pt/spectralscan/src/eu/kanade/tachiyomi/extension/pt/spectralscan/NexusDecrypt.kt:6 |
| src/pt/spectralx | pt-BR | 7830365537298913189 |  |  | manual | unresolved_search_request | src/pt/spectralx/src/eu/kanade/tachiyomi/extension/pt/spectralx/SpectralX.kt:11 |
| src/pt/sssscanlator | pt-BR | 1497838059713668619 |  |  | manual | unresolved_search_request | src/pt/sssscanlator/src/eu/kanade/tachiyomi/extension/pt/sssscanlator/YomuComics.kt:8 |
| src/pt/superecchi | pt-BR | 3268085364816772879 |  |  | manual | unresolved_json_mapping | src/pt/superecchi/src/eu/kanade/tachiyomi/extension/pt/superecchi/SuperEcchi.kt:9 |
| src/pt/superhentai | pt-BR | 2703205747448973944 |  |  | manual | unresolved_search_request | src/pt/superhentai/src/eu/kanade/tachiyomi/extension/pt/superhentai/SuperHentai.kt:8 |
| src/pt/superhq | pt-BR | 8618551173246946816 |  |  | manual | unresolved_search_request | src/pt/superhq/src/eu/kanade/tachiyomi/extension/pt/superhq/SuperHQ.kt:7 |
| src/pt/taimumangas | pt-BR | 8914871231496469978 |  |  | manual | unresolved_search_request | src/pt/taimumangas/src/eu/kanade/tachiyomi/extension/pt/taimumangas/TaimuMangas.kt:8 |
| src/pt/taiyo | pt-BR | 7387610647818309943 |  |  | manual | custom_post_body | src/pt/taiyo/src/eu/kanade/tachiyomi/extension/pt/taiyo/Taiyo.kt:10 |
| src/pt/tankouhentai | pt-BR | 9200419821846585447 | madara | multisrc | passed |  | src/pt/tankouhentai |
| src/pt/taosect | pt-BR | 784276282691018699 |  |  | manual | unresolved_json_mapping | src/pt/taosect/src/eu/kanade/tachiyomi/extension/pt/taosect/TaoSect.kt:9 |
| src/pt/temakimangas | pt-BR | 677370205708439700 | zeistmanga | multisrc | passed |  | src/pt/temakimangas |
| src/pt/tiamanhwa | pt-BR | 8823653003339002799 | madara | multisrc | passed |  | src/pt/tiamanhwa |
| src/pt/timelinecomics | pt-BR | 7115586439863780878 |  |  | blocked | native_bitmap_descramble | src/pt/timelinecomics/src/eu/kanade/tachiyomi/extension/pt/timelinecomics/TimelineComics.kt:3 |
| src/pt/toonbr | pt-BR | 534693024654050396 |  |  | manual | unresolved_json_mapping | src/pt/toonbr/src/eu/kanade/tachiyomi/extension/pt/toonbr/ToonBr.kt:13 |
| src/pt/traducoesdolipe | pt-BR | 3650511144741653873 | zeistmanga |  | manual | custom_kotlin_override | src/pt/traducoesdolipe/src/eu/kanade/tachiyomi/extension/pt/traducoesdolipe/TraducoesDoLipe.kt:36 |
| src/pt/tsundokutraducoes | pt-BR | 2091088265283814173 | mangathemesia | multisrc | passed |  | src/pt/tsundokutraducoes |
| src/pt/universohentai | pt-BR | 4207492914234184899 | gattsu |  | manual | custom_kotlin_override | src/pt/universohentai/src/eu/kanade/tachiyomi/extension/pt/universohentai/UniversoHentai.kt:1 |
| src/pt/vegitoons | pt-BR | 7104462396017692362 | greenshit |  | manual | unsupported_theme | src/pt/vegitoons/build.gradle.kts:11 |
| src/pt/verdinha | pt-BR | 3410911112857734134 | greenshit |  | manual | unsupported_theme | src/pt/verdinha/build.gradle.kts:11 |
| src/pt/xxxyaoi | pt-BR | 4493410832840030334 |  |  | blocked | blocked_dynamic_js | src/pt/xxxyaoi/src/eu/kanade/tachiyomi/extension/pt/xxxyaoi/Decoders.kt:66 |
| src/pt/yaoifanclub | pt-BR | 1639406669358106687 | madara | multisrc | passed |  | src/pt/yaoifanclub |
| src/pt/yomumangas | pt-BR | 1636954121036022614 |  |  | manual | unresolved_json_mapping | src/pt/yomumangas/src/eu/kanade/tachiyomi/extension/pt/yomumangas/YomuMangas.kt:7 |
| src/pt/yuriverso | pt-BR | 4476506734614164770 | madara |  | manual | custom_kotlin_override | src/pt/yuriverso/src/eu/kanade/tachiyomi/extension/pt/yuriverso/YuriOnAir.kt:9 |
| src/pt/zettahq | pt-BR | 4655858297496198897 |  |  | manual | unresolved_search_request | src/pt/zettahq/src/eu/kanade/tachiyomi/extension/pt/zettahq/ZettaHQ.kt:8 |
| src/ru/acomics | ru | 1396426423555611180 |  |  | manual | unresolved_search_request | src/ru/acomics/src/eu/kanade/tachiyomi/extension/ru/acomics/AComics.kt:9 |
| src/ru/allhentai | ru | 1809051393403180443 | grouple |  | manual | unsupported_theme | src/ru/allhentai/build.gradle.kts:11 |
| src/ru/astramanga | ru | 7938304578940592570 |  |  | manual | unresolved_search_request | src/ru/astramanga/src/eu/kanade/tachiyomi/extension/ru/astramanga/AstraManga.kt:8 |
| src/ru/comx | ru | 1114173092141608635 |  |  | blocked | blocked_webview | src/ru/comx/src/eu/kanade/tachiyomi/extension/ru/comx/DleGuardResolver.kt:51 |
| src/ru/desu | ru | 6684416167758830305 |  |  | manual | unresolved_search_request | src/ru/desu/src/eu/kanade/tachiyomi/extension/ru/desu/Desu.kt:12 |
| src/ru/henchan | ru | 5504588601186153612 | multichan |  | manual | custom_kotlin_override | src/ru/henchan/src/eu/kanade/tachiyomi/extension/ru/henchan/HenChan.kt:75 |
| src/ru/hentailib | ru | 6425650164840473547 | libgroup |  | manual | unsupported_theme | src/ru/hentailib/build.gradle.kts:11 |
| src/ru/inkstory | ru | 2026387314200968454 | inkstory |  | manual | unsupported_theme | src/ru/inkstory/build.gradle.kts:11 |
| src/ru/mangabuff | ru | 4008409601887986192 |  |  | blocked | native_bitmap_descramble | src/ru/mangabuff/src/eu/kanade/tachiyomi/extension/ru/mangabuff/MangaBuff.kt:3 |
| src/ru/mangachan | ru | 7 | multichan | multisrc | passed |  | src/ru/mangachan |
| src/ru/mangahub | ru | 8601336865408732240 |  |  | manual | unresolved_search_request | src/ru/mangahub/src/eu/kanade/tachiyomi/extension/ru/mangahub/Mangahub.kt:10 |
| src/ru/mangalib | ru | 6111047689498497237 | libgroup |  | manual | unsupported_theme | src/ru/mangalib/build.gradle.kts:11 |
| src/ru/mangamen | ru | 601889634773560665 |  |  | manual | unresolved_search_request | src/ru/mangamen/src/eu/kanade/tachiyomi/extension/ru/mangamen/MangaMen.kt:9 |
| src/ru/mangapoisk | ru | 4092015241327675443 |  |  | manual | unresolved_selectors | src/ru/mangapoisk/src/eu/kanade/tachiyomi/extension/ru/mangapoisk/MangaPoisk.kt:7 |
| src/ru/mangashi | ru | 735260312965788798 |  |  | manual | unresolved_search_request | src/ru/mangashi/src/eu/kanade/tachiyomi/extension/ru/mangashi/MangaShi.kt:9 |
| src/ru/mintmanga | ru | 6 | grouple |  | manual | unsupported_theme | src/ru/mintmanga/build.gradle.kts:11 |
| src/ru/ninegrid | ru | 5811065998267343017 |  |  | manual | custom_interceptor_or_protocol | src/ru/ninegrid/src/eu/kanade/tachiyomi/extension/ru/ninegrid/NineGrid.kt:10 |
| src/ru/nudemoon | ru | 6384784374922886076 |  |  | manual | unresolved_selectors | src/ru/nudemoon/src/eu/kanade/tachiyomi/extension/ru/nudemoon/Nudemoon.kt:10 |
| src/ru/puremanga | ru | 501392872283294667 | inkstory |  | manual | unsupported_theme | src/ru/puremanga/build.gradle.kts:11 |
| src/ru/readmanga | ru | 5 | grouple |  | manual | unsupported_theme | src/ru/readmanga/build.gradle.kts:11 |
| src/ru/rutoki | ru | 2671590975664455263 |  |  | blocked | blocked_dynamic_js | src/ru/rutoki/src/eu/kanade/tachiyomi/extension/ru/rutoki/Cipher.kt:35 |
| src/ru/seimanga | ru | 6340120447386662351 | grouple |  | manual | unsupported_theme | src/ru/seimanga/build.gradle.kts:11 |
| src/ru/selfmanga | ru | 5227602742162454547 | grouple |  | manual | unsupported_theme | src/ru/selfmanga/build.gradle.kts:11 |
| src/ru/senkognito | ru | 8393977756208732343 | senkuro |  | manual | unsupported_theme | src/ru/senkognito/build.gradle.kts:11 |
| src/ru/senkuro | ru | 1452500215874655811 | senkuro |  | manual | unsupported_theme | src/ru/senkuro/build.gradle.kts:11 |
| src/ru/slashlib | ru | 2730544188738947015 | libgroup |  | manual | unsupported_theme | src/ru/slashlib/build.gradle.kts:12 |
| src/ru/tomilolib | ru | 7420534233267322527 |  |  | manual | unresolved_json_mapping | src/ru/tomilolib/src/eu/kanade/tachiyomi/extension/ru/tomilolib/TomiloLib.kt:12 |
| src/ru/unicomics | ru | 6859623422196397486 |  |  | manual | unresolved_search_request | src/ru/unicomics/src/eu/kanade/tachiyomi/extension/ru/unicomics/UniComics.kt:8 |
| src/ru/usagi | ru | 5705163226489175947 | grouple |  | manual | unsupported_theme | src/ru/usagi/build.gradle.kts:11 |
| src/ru/wamanga | ru | 1686869715645322994 |  |  | manual | unresolved_search_request | src/ru/wamanga/src/eu/kanade/tachiyomi/extension/ru/wamanga/WaManga.kt:7 |
| src/ru/webfandom | ru | 2360364354461725574 |  |  | manual | unresolved_search_request | src/ru/webfandom/src/eu/kanade/tachiyomi/extension/ru/webfandom/Webfandom.kt:8 |
| src/ru/webofcomics | ru | 2693229862588940840 |  |  | manual | custom_interceptor_or_protocol | src/ru/webofcomics/src/eu/kanade/tachiyomi/extension/ru/webofcomics/CheckPageInterceptor.kt:3 |
| src/ru/yagamiproject | ru | 5458965504724393093 |  |  | manual | unresolved_selectors | src/ru/yagamiproject/src/eu/kanade/tachiyomi/extension/ru/yagamiproject/YagamiProject.kt:9 |
| src/ru/yaoichan | ru | 2466512768990363955 | multichan | multisrc | passed |  | src/ru/yaoichan |
| src/th/bocchimanga | th | 1188327600687907060 |  |  | manual | unresolved_search_request | src/th/bocchimanga/src/eu/kanade/tachiyomi/extension/th/bocchimanga/BocchiManga.kt:7 |
| src/th/bullymanga | th | 916548575565854572 |  |  | manual | unresolved_selectors | src/th/bullymanga/src/eu/kanade/tachiyomi/extension/th/bullymanga/BullyManga.kt:8 |
| src/th/cat300 | th | 6055828959180481405 | madara | multisrc | passed |  | src/th/cat300 |
| src/th/dongmanga | th | 412880068769253150 |  |  | manual | unresolved_search_request | src/th/dongmanga/src/eu/kanade/tachiyomi/extension/th/dongmanga/DongManga.kt:8 |
| src/th/doodmanga | th | 4393941999923514698 | madara |  | blocked | blocked_image_crypto | src/th/doodmanga/src/eu/kanade/tachiyomi/extension/th/doodmanga/Doodmanga.kt:17 |
| src/th/doujin69 | th | 216615711286665281 | mangathemesia | multisrc | passed |  | src/th/doujin69 |
| src/th/doujinlc | th | 4360984402391235039 | madara | multisrc | passed |  | src/th/doujinlc |
| src/th/doujinmoon | th | 1953904877869380978 | mangathemesia | multisrc | passed |  | src/th/doujinmoon |
| src/th/doujinxh | th | 3749607867432167357 | madara | multisrc | passed |  | src/th/doujinxh |
| src/th/doujinza | th | 3715220935638762635 | madara | multisrc | passed |  | src/th/doujinza |
| src/th/ecchidoujin | th | 7257262636858275074 | mangathemesia | multisrc | passed |  | src/th/ecchidoujin |
| src/th/finmanga | th | 7656859857051979814 | mangathemesia | multisrc | passed |  | src/th/finmanga |
| src/th/flashmanga | th | 3953857548169222543 | mangathemesia | multisrc | passed |  | src/th/flashmanga |
| src/th/goddoujin | th | 3638625079908519060 | mangathemesia | multisrc | passed |  | src/th/goddoujin |
| src/th/godhman | th | 9132357937461154424 | mangathemesia | multisrc | passed |  | src/th/godhman |
| src/th/gomanga | th | 748167751985747523 | mangathemesia | multisrc | passed |  | src/th/gomanga |
| src/th/hentaithaicom | th | 2702202332509828044 | hentaithai |  | blocked | native_bitmap_descramble | lib-multisrc/hentaithai/src/eu/kanade/tachiyomi/multisrc/hentaithai/LayerInterceptor.kt:3 |
| src/th/hentaithainet | th | 4193399775119194496 | hentaithai |  | blocked | native_bitmap_descramble | lib-multisrc/hentaithai/src/eu/kanade/tachiyomi/multisrc/hentaithai/LayerInterceptor.kt:3 |
| src/th/inumanga | th | 8311212024513454469 | mangathemesia | multisrc | passed |  | src/th/inumanga |
| src/th/kingsmanga | th | 1587589192279166197 |  |  | manual | unresolved_json_mapping | src/th/kingsmanga/src/eu/kanade/tachiyomi/extension/th/kingsmanga/KingsManga.kt:8 |
| src/th/manga168 | th | 8294739153755503988 |  |  | manual | unresolved_search_request | src/th/manga168/src/eu/kanade/tachiyomi/extension/th/manga168/Manga168.kt:9 |
| src/th/mangablackcat | th | 2248402620929558947 |  |  | manual | unresolved_json_mapping | src/th/mangablackcat/src/eu/kanade/tachiyomi/extension/th/mangablackcat/MangaBlackCat.kt:9 |
| src/th/mangad | th | 6245266023917302493 |  |  | manual | unresolved_search_request | src/th/mangad/src/eu/kanade/tachiyomi/extension/th/mangad/MangaD.kt:7 |
| src/th/mangaisekaithai | th | 216201039129437954 | madara |  | blocked | native_bitmap_descramble | src/th/mangaisekaithai/src/eu/kanade/tachiyomi/extension/th/mangaisekaithai/MangaIsekaiThai.kt:3 |
| src/th/mangakimi | th | 358347131669055728 | mangathemesia |  | blocked | native_bitmap_descramble | src/th/mangakimi/src/eu/kanade/tachiyomi/extension/th/mangakimi/MangaKimi.kt:3 |
| src/th/mangalc | th | 5607835948857138011 | madara | multisrc | passed |  | src/th/mangalc |
| src/th/manganeko | th | 5623426415743614214 | mangathemesia | multisrc | passed |  | src/th/manganeko |
| src/th/mangastep | th | 4667424178290106010 | mangathemesia | multisrc | passed |  | src/th/mangastep |
| src/th/mangasuper | th | 7112244214971016458 | madara | multisrc | passed |  | src/th/mangasuper |
| src/th/mangathnet | th | 4625906154234655279 |  |  | manual | unresolved_search_request | src/th/mangathnet/src/eu/kanade/tachiyomi/extension/th/mangathnet/MangaThNet.kt:7 |
| src/th/manhuabug | th | 1111043926688521377 | madara |  | blocked | native_bitmap_descramble | src/th/manhuabug/src/eu/kanade/tachiyomi/extension/th/manhuabug/ManhuaBug.kt:3 |
| src/th/manhuathai | th | 7916744898099174736 | madara |  | blocked | native_bitmap_descramble | src/th/manhuathai/src/eu/kanade/tachiyomi/extension/th/manhuathai/ManhuaThai.kt:3 |
| src/th/manhwabreakup | th | 4798104006981431448 | madara |  | blocked | native_bitmap_descramble | src/th/manhwabreakup/src/eu/kanade/tachiyomi/extension/th/manhwabreakup/ManhwaBreakup.kt:3 |
| src/th/mikudoujin | th | 3142948916822290453 |  |  | manual | unresolved_selectors | src/th/mikudoujin/src/eu/kanade/tachiyomi/extension/th/mikudoujin/MikuDoujin.kt:10 |
| src/th/nanomanga | th | 3550177077789424838 | madara | multisrc | passed |  | src/th/nanomanga |
| src/th/nekohentai | th | 8966822301805339760 |  |  | manual | unresolved_selectors | src/th/nekohentai/src/eu/kanade/tachiyomi/extension/th/nekohentai/NekoHentai.kt:10 |
| src/th/nekopost | th | 4353470354941192417 |  |  | manual | custom_post_body | src/th/nekopost/src/eu/kanade/tachiyomi/extension/th/nekopost/Nekopost.kt:8 |
| src/th/niceoppai | th | 7720269837249664423 |  |  | manual | unresolved_search_request | src/th/niceoppai/src/eu/kanade/tachiyomi/extension/th/niceoppai/Niceoppai.kt:7 |
| src/th/ntrmanga | th | 2123874844305574539 | mangathemesia | multisrc | passed |  | src/th/ntrmanga |
| src/th/one08read | th | 64300093736011954 | mangathemesia | multisrc | passed |  | src/th/one08read |
| src/th/one668manga | th | 3511888750873871322 | mangathemesia | multisrc | passed |  | src/th/one668manga |
| src/th/oremanga | th | 2081564483403474647 |  |  | blocked | native_bitmap_descramble | src/th/oremanga/src/eu/kanade/tachiyomi/extension/th/oremanga/OreManga.kt:3 |
| src/th/rankermanga | th | 8308198409738470637 | zmanga |  | manual | custom_kotlin_override | src/th/rankermanga/src/eu/kanade/tachiyomi/extension/th/rankermanga/RankerManga.kt:51 |
| src/th/readrealm | th | 702761992332293393 |  |  | manual | unresolved_search_request | src/th/readrealm/src/eu/kanade/tachiyomi/extension/th/readrealm/ReadRealm.kt:11 |
| src/th/readtoon | th | 3929777603004177982 |  |  | manual | unsupported_crypto_flow | src/th/readtoon/src/eu/kanade/tachiyomi/extension/th/readtoon/ReadToon.kt:9 |
| src/th/reapertrans | th | 9050053825457509475 | mangathemesia | multisrc | passed |  | src/th/reapertrans |
| src/th/singmanga | th | 834994810873638550 | mangathemesia | multisrc | passed |  | src/th/singmanga |
| src/th/slowmanga | th | 3894617311216312574 | mangathemesia | multisrc | passed |  | src/th/slowmanga |
| src/th/sodsaime | th | 8174267898467838103 | mangathemesia | multisrc | passed |  | src/th/sodsaime |
| src/th/speedmanga | th | 3338047643419578004 | mangathemesia | multisrc | passed |  | src/th/speedmanga |
| src/th/tanukimanga | th | 422195356897516502 | mangathemesia | multisrc | passed |  | src/th/tanukimanga |
| src/th/thaimanga | th | 6145049378633382077 | mangathemesia | multisrc | passed |  | src/th/thaimanga |
| src/th/toomtammanga | th | 5640783863041818405 | mangathemesia | multisrc | passed |  | src/th/toomtammanga |
| src/th/toonhunter | th | 5501367022610888708 | mangathemesia | multisrc | passed |  | src/th/toonhunter |
| src/th/toonjai | th | 4083371529884897098 |  |  | manual | unresolved_search_request | src/th/toonjai/src/eu/kanade/tachiyomi/extension/th/toonjai/Toonjai.kt:7 |
| src/th/whytoon | th | 2537618180202255574 |  |  | manual | unresolved_search_request | src/th/whytoon/src/eu/kanade/tachiyomi/extension/th/whytoon/WhyToon.kt:7 |
| src/tr/aerotoon | tr | 1538587979414015537 |  |  | manual | unresolved_search_request | src/tr/aerotoon/src/eu/kanade/tachiyomi/extension/tr/aerotoon/AeroToon.kt:8 |
| src/tr/aesirscans | tr | 4421049203208952015 | zeistmanga |  | manual | custom_kotlin_override | src/tr/aesirscans/src/eu/kanade/tachiyomi/extension/tr/aesirscans/AesirScans.kt:55 |
| src/tr/afroditscans | tr | 4839000923958753250 | uzaymanga | multisrc | passed |  | src/tr/afroditscans |
| src/tr/aftertoon | tr | 4376691742390318529 |  |  | manual | unresolved_search_request | src/tr/aftertoon/src/eu/kanade/tachiyomi/extension/tr/aftertoon/AfterToon.kt:7 |
| src/tr/ailurascans | tr | 4640901502504370696 | duckscans |  | blocked | native_bitmap_descramble | lib-multisrc/duckscans/src/eu/kanade/tachiyomi/multisrc/duckscans/ReaderInterceptor.kt:3 |
| src/tr/amangaplanet | tr | 5164979204020878495 | mangathemesia | multisrc | passed |  | src/tr/amangaplanet |
| src/tr/anikiga | tr | 8011699941614610362 | madara | multisrc | passed |  | src/tr/anikiga |
| src/tr/araznovel | tr | 6376619749329806300 |  |  | blocked | blocked_webview | src/tr/araznovel/src/eu/kanade/tachiyomi/extension/tr/araznovel/ArazNovel.kt:104 |
| src/tr/arcurafansub | tr | 4787423248001527550 | mangathemesia | multisrc | passed |  | src/tr/arcurafansub |
| src/tr/averisfansub | tr | 3678110616121957660 | madara | multisrc | passed |  | src/tr/averisfansub |
| src/tr/diamondfansub | tr | 4357416108470845594 | madara | multisrc | passed |  | src/tr/diamondfansub |
| src/tr/duckscans | tr | 4089747984244989816 | duckscans |  | blocked | native_bitmap_descramble | lib-multisrc/duckscans/src/eu/kanade/tachiyomi/multisrc/duckscans/ReaderInterceptor.kt:3 |
| src/tr/eldermanga | tr | 5412929724953013469 | uzaymanga | multisrc | passed |  | src/tr/eldermanga |
| src/tr/eskimangalar | tr | 455290087526139932 | uzaymanga | multisrc | passed |  | src/tr/eskimangalar |
| src/tr/faichisubs | tr | 8160196832207812846 |  |  | manual | unresolved_search_request | src/tr/faichisubs/src/eu/kanade/tachiyomi/extension/tr/faichisubs/FaichiSubs.kt:7 |
| src/tr/gafeland | tr | 3266930735690843593 |  | transpiled | passed |  | src/tr/gafeland |
| src/tr/gaiatoon | tr | 7364322791901505063 | mangathemesia | multisrc | passed |  | src/tr/gaiatoon |
| src/tr/ghosthentai | tr | 8123244641427878412 | madara | multisrc | passed |  | src/tr/ghosthentai |
| src/tr/golgebahcesi | tr | 7442439989890509521 |  |  | blocked | blocked_image_crypto | src/tr/golgebahcesi/src/eu/kanade/tachiyomi/extension/tr/golgebahcesi/GolgeBahcesi.kt:273 |
| src/tr/hattorimanga | tr | 1862736259549588334 |  |  | manual | unresolved_search_request | src/tr/hattorimanga/src/eu/kanade/tachiyomi/extension/tr/hattorimanga/HattoriManga.kt:10 |
| src/tr/hattoriscans | tr | 6626267008161352237 |  |  | manual | custom_interceptor_or_protocol | src/tr/hattoriscans/src/eu/kanade/tachiyomi/extension/tr/hattoriscans/HattoriScans.kt:11 |
| src/tr/hayalistic | tr | 546920749196078093 |  |  | manual | custom_interceptor_or_protocol | src/tr/hayalistic/src/eu/kanade/tachiyomi/extension/tr/hayalistic/Hayalistic.kt:7 |
| src/tr/holyscans | tr | 5655539211698234342 |  |  | manual | custom_interceptor_or_protocol | src/tr/holyscans/src/eu/kanade/tachiyomi/extension/tr/holyscans/HolyScans.kt:12 |
| src/tr/juratempest | tr | 8286382933548342026 |  |  | blocked | blocked_image_crypto | src/tr/juratempest/src/eu/kanade/tachiyomi/extension/tr/juratempest/ReaderSession.kt:36 |
| src/tr/kairatoon | tr | 3759878972130438558 |  |  | manual | unresolved_search_request | src/tr/kairatoon/src/eu/kanade/tachiyomi/extension/tr/kairatoon/Kairatoon.kt:8 |
| src/tr/kazescans | tr | 8948534014820087218 | zeistmanga |  | manual | custom_kotlin_override | src/tr/kazescans/src/eu/kanade/tachiyomi/extension/tr/kazescans/KazeScans.kt:56 |
| src/tr/korelimanga | tr | 1381583102051609700 | initmanga |  | blocked | native_bitmap_descramble | lib-multisrc/initmanga/src/eu/kanade/tachiyomi/multisrc/initmanga/ImageProtector.kt:3 |
| src/tr/koreliscans | tr | 1475942648540931708 | mangathemesia | multisrc | passed |  | src/tr/koreliscans |
| src/tr/kuroimanga | tr | 8755089223917220341 | madara | multisrc | passed |  | src/tr/kuroimanga |
| src/tr/laviniafansub | tr | 3269982329415083765 | madara | multisrc | passed |  | src/tr/laviniafansub |
| src/tr/limonmanga | tr | 7878720572813992644 | uzaymanga | multisrc | passed |  | src/tr/limonmanga |
| src/tr/lunascans | tr | 6989973853577548620 | madara |  | manual | custom_kotlin_override | src/tr/lunascans/src/eu/kanade/tachiyomi/extension/tr/lunascans/LunaScans.kt:62 |
| src/tr/mangacix | tr | 3129679266035695979 |  |  | manual | unsupported_crypto_flow | src/tr/mangacix/src/eu/kanade/tachiyomi/extension/tr/mangacix/Mangacix.kt:8 |
| src/tr/mangadenizi | tr | 5186628758186958017 |  |  | blocked | native_bitmap_descramble | src/tr/mangadenizi/src/eu/kanade/tachiyomi/extension/tr/mangadenizi/UnscramblerInterceptor.kt:3 |
| src/tr/mangadiyari | tr | 1376929341843631623 |  |  | manual | unresolved_search_request | src/tr/mangadiyari/src/eu/kanade/tachiyomi/extension/tr/mangadiyari/MangaDiyari.kt:8 |
| src/tr/mangadusleri | tr | 1206358177665528952 |  |  | manual | custom_interceptor_or_protocol | src/tr/mangadusleri/src/eu/kanade/tachiyomi/extension/tr/mangadusleri/Mangadusleri.kt:8 |
| src/tr/mangakulesi | tr | 6081935924304798514 | uzaymanga | multisrc | passed |  | src/tr/mangakulesi |
| src/tr/mangakusu | tr | 6479744508771928030 | mangathemesia | multisrc | passed |  | src/tr/mangakusu |
| src/tr/mangakutuphanem | tr | 8279464027891999680 |  |  | manual | custom_interceptor_or_protocol | src/tr/mangakutuphanem/src/eu/kanade/tachiyomi/extension/tr/mangakutuphanem/MangaKutuphanem.kt:11 |
| src/tr/mangamac | tr | 1177805345796737831 |  |  | manual | unresolved_search_request | src/tr/mangamac/src/eu/kanade/tachiyomi/extension/tr/mangamac/MangaMAC.kt:7 |
| src/tr/mangaportali | tr | 2022032978410218674 |  |  | manual | unresolved_search_request | src/tr/mangaportali/src/eu/kanade/tachiyomi/extension/tr/mangaportali/MangaPortali.kt:8 |
| src/tr/mangaruhu | tr | 8370882282338930409 | initmanga |  | blocked | native_bitmap_descramble | lib-multisrc/initmanga/src/eu/kanade/tachiyomi/multisrc/initmanga/ImageProtector.kt:3 |
| src/tr/mangaship | tr | 7110025728969951060 |  |  | manual | custom_interceptor_or_protocol | src/tr/mangaship/src/eu/kanade/tachiyomi/extension/tr/mangaship/MangaBahcesi.kt:8 |
| src/tr/mangatepesi | tr | 4148262432517288785 |  |  | manual | unresolved_search_request | src/tr/mangatepesi/src/eu/kanade/tachiyomi/extension/tr/mangatepesi/MangaTepesi.kt:7 |
| src/tr/mangatilkisi | tr | 1820900722595855271 | madara |  | manual | custom_kotlin_override | src/tr/mangatilkisi/src/eu/kanade/tachiyomi/extension/tr/mangatilkisi/MangaTilkisi.kt:26 |
| src/tr/mangatr | tr | 4990678311970770946 |  |  | blocked | blocked_antibot_pow | src/tr/mangatr/src/eu/kanade/tachiyomi/extension/tr/mangatr/DDoSGuardInterceptor.kt:11 |
| src/tr/mangawow | tr | 2576579305327069452 | madara | multisrc | passed |  | src/tr/mangawow |
| src/tr/mangawt | tr | 9068262319581900273 |  |  | manual | unresolved_search_request | src/tr/mangawt/src/eu/kanade/tachiyomi/extension/tr/mangawt/MangaWT.kt:8 |
| src/tr/mangitto | tr | 4535626560473424586 |  |  | manual | unresolved_search_request | src/tr/mangitto/src/eu/kanade/tachiyomi/extension/tr/mangitto/Mangitto.kt:8 |
| src/tr/merlinmanga | tr | 896733953724376427 | madara |  | manual | custom_kotlin_override | src/tr/merlinmanga/src/eu/kanade/tachiyomi/extension/tr/merlinmanga/MerlinManga.kt:50 |
| src/tr/merlinscans | tr | 4883620005315879682 | initmanga |  | blocked | native_bitmap_descramble | lib-multisrc/initmanga/src/eu/kanade/tachiyomi/multisrc/initmanga/ImageProtector.kt:3 |
| src/tr/mikrokosmosfansub | tr | 2294150032592593429 |  |  | manual | unresolved_search_request | src/tr/mikrokosmosfansub/src/eu/kanade/tachiyomi/extension/tr/mikrokosmosfansub/MikrokosmosFansub.kt:7 |
| src/tr/milasub | tr | 5672794736121634742 | madara |  | manual | custom_kotlin_override | src/tr/milasub/src/eu/kanade/tachiyomi/extension/tr/milasub/MilaSub.kt:19 |
| src/tr/mindafansub | tr | 8477380026777524321 | madara | multisrc | passed |  | src/tr/mindafansub |
| src/tr/monomanga | tr | 7385940383162035314 |  |  | manual | unresolved_search_request | src/tr/monomanga/src/eu/kanade/tachiyomi/extension/tr/monomanga/MonoManga.kt:8 |
| src/tr/moondaisyscans | tr | 2732049206654972364 | mangathemesia | multisrc | passed |  | src/tr/moondaisyscans |
| src/tr/nemesisscans | tr | 4325951682189741537 |  |  | manual | unresolved_json_mapping | src/tr/nemesisscans/src/eu/kanade/tachiyomi/extension/tr/nemesisscans/Nemesisscans.kt:7 |
| src/tr/nirvanamanga | tr | 2783611133798677654 | mangathemesia | multisrc | passed |  | src/tr/nirvanamanga |
| src/tr/niverafansub | tr | 3875676731760385630 | madara |  | manual | custom_kotlin_override | src/tr/niverafansub/src/eu/kanade/tachiyomi/extension/tr/niverafansub/NiveraFansub.kt:14 |
| src/tr/nonafansub | tr | 6950657126825357964 | madara | multisrc | passed |  | src/tr/nonafansub |
| src/tr/oblivionscans | tr | 6347787465770700871 | duckscans |  | blocked | native_bitmap_descramble | lib-multisrc/duckscans/src/eu/kanade/tachiyomi/multisrc/duckscans/ReaderInterceptor.kt:3 |
| src/tr/okutoon | tr | 6023377011056301844 |  |  | manual | unresolved_search_request | src/tr/okutoon/src/eu/kanade/tachiyomi/extension/tr/okutoon/OkuToon.kt:8 |
| src/tr/opiatoon | tr | 2266890064732906146 | madara |  | manual | custom_kotlin_override | src/tr/opiatoon/src/eu/kanade/tachiyomi/extension/tr/opiatoon/Opiatoon.kt:5 |
| src/tr/orimanga | tr | 4629101508845138320 | initmanga |  | blocked | native_bitmap_descramble | lib-multisrc/initmanga/src/eu/kanade/tachiyomi/multisrc/initmanga/ImageProtector.kt:3 |
| src/tr/otakuangel | tr | 2964530292665029215 |  |  | manual | unresolved_search_request | src/tr/otakuangel/src/eu/kanade/tachiyomi/extension/tr/otakuangel/OtakuAngel.kt:7 |
| src/tr/outcatsscans | tr | 697971114327882226 | madara | multisrc | passed |  | src/tr/outcatsscans |
| src/tr/paradoxscans | tr | 3730980240510982131 | initmanga |  | blocked | native_bitmap_descramble | lib-multisrc/initmanga/src/eu/kanade/tachiyomi/multisrc/initmanga/ImageProtector.kt:3 |
| src/tr/patimanga | tr | 6167788720399583825 | mangathemesia | multisrc | passed |  | src/tr/patimanga |
| src/tr/piescans | tr | 7253944895138761719 |  |  | blocked | native_bitmap_descramble | src/tr/piescans/src/eu/kanade/tachiyomi/extension/tr/piescans/ImageInterceptor.kt:3 |
| src/tr/ragnarscans | tr | 1571842183434448758 | initmanga |  | blocked | native_bitmap_descramble | lib-multisrc/initmanga/src/eu/kanade/tachiyomi/multisrc/initmanga/ImageProtector.kt:3 |
| src/tr/raindropfansub | tr | 5020277403848576351 | mangathemesia |  | manual | custom_kotlin_override | src/tr/raindropfansub/src/eu/kanade/tachiyomi/extension/tr/raindropfansub/RaindropFansub.kt:7 |
| src/tr/ruyamanga | tr | 5786550835901373927 | madara |  | manual | custom_kotlin_override | src/tr/ruyamanga/src/eu/kanade/tachiyomi/extension/tr/ruyamanga/RuyaManga.kt:21 |
| src/tr/sacguzellik | tr | 4941374504327278648 | madara |  | manual | custom_kotlin_override | src/tr/sacguzellik/src/eu/kanade/tachiyomi/extension/tr/sacguzellik/SacGuzellik.kt:43 |
| src/tr/seitoon | tr | 5545124468484671399 |  |  | manual | custom_interceptor_or_protocol | src/tr/seitoon/src/eu/kanade/tachiyomi/extension/tr/seitoon/AssetTokenInterceptor.kt:4 |
| src/tr/sereinscan | tr | 1993924607457500259 | mangathemesia | multisrc | passed |  | src/tr/sereinscan |
| src/tr/shadowceviri | tr | 3852979672050614736 | zeistmanga | multisrc | passed |  | src/tr/shadowceviri |
| src/tr/shijiescans | tr | 876756264275379458 | mangathemesia | multisrc | passed |  | src/tr/shijiescans |
| src/tr/siyahmelek | tr | 3737240362254347902 | initmanga |  | blocked | native_bitmap_descramble | lib-multisrc/initmanga/src/eu/kanade/tachiyomi/multisrc/initmanga/ImageProtector.kt:3 |
| src/tr/sleptmanga | tr | 2901533594719087473 |  |  | manual | custom_interceptor_or_protocol | src/tr/sleptmanga/src/eu/kanade/tachiyomi/extension/tr/sleptmanga/SleptManga.kt:8 |
| src/tr/strayfansub | tr | 7536061906713738443 | mangathemesia |  | manual | custom_kotlin_override | src/tr/strayfansub/src/eu/kanade/tachiyomi/extension/tr/strayfansub/StrayFansub.kt:12 |
| src/tr/summertoon | tr | 1346985078461508977 | mangathemesia |  | manual | custom_kotlin_override | src/tr/summertoon/src/eu/kanade/tachiyomi/extension/tr/summertoon/SummerToon.kt:44 |
| src/tr/sunsetmanga | tr | 6406690174131145499 |  |  | manual | unresolved_search_request | src/tr/sunsetmanga/src/eu/kanade/tachiyomi/extension/tr/sunsetmanga/SunsetManga.kt:8 |
| src/tr/tarotscans | tr | 8054539304013575208 | madara | multisrc | passed |  | src/tr/tarotscans |
| src/tr/tenshimanga | tr | 5906663076478194825 | uzaymanga | multisrc | passed |  | src/tr/tenshimanga |
| src/tr/tonizutoon | tr | 5222101826721428426 | madara |  | manual | custom_kotlin_override | src/tr/tonizutoon/src/eu/kanade/tachiyomi/extension/tr/tonizutoon/TonizuToon.kt:5 |
| src/tr/toontaku | tr | 8871964332446395715 |  |  | manual | unresolved_selectors | src/tr/toontaku/src/eu/kanade/tachiyomi/extension/tr/toontaku/Toontaku.kt:8 |
| src/tr/tortugaceviri | tr | 1479830960881750685 | madara | multisrc | passed |  | src/tr/tortugaceviri |
| src/tr/trmanga | tr | 7237724101525767746 |  |  | manual | unresolved_search_request | src/tr/trmanga/src/eu/kanade/tachiyomi/extension/tr/trmanga/TrManga.kt:9 |
| src/tr/turkcemangaoku | tr | 1213201447439140959 | madara | multisrc | passed |  | src/tr/turkcemangaoku |
| src/tr/ucracizgiroman | tr | 2895434874576908511 |  |  | blocked | native_bitmap_descramble | src/tr/ucracizgiroman/src/eu/kanade/tachiyomi/extension/tr/ucracizgiroman/UcraCizgiRoman.kt:3 |
| src/tr/uzaymanga | tr | 9155782272853059412 | uzaymanga | multisrc | passed |  | src/tr/uzaymanga |
| src/tr/webtoonhatti | tr | 8902732421830627437 | madara | multisrc | passed |  | src/tr/webtoonhatti |
| src/tr/webtoonia | tr | 2519173041052749659 | madara | multisrc | passed |  | src/tr/webtoonia |
| src/tr/webtoonoku | tr | 5965966687692704047 |  |  | manual | unresolved_search_request | src/tr/webtoonoku/src/eu/kanade/tachiyomi/extension/tr/webtoonoku/WebtoonOku.kt:9 |
| src/tr/xiaoaitoon | tr | 3151409498215291942 |  | transpiled | passed |  | src/tr/xiaoaitoon |
| src/tr/yaoiflix | tr | 9083257818102461515 |  |  | manual | unresolved_selectors | src/tr/yaoiflix/src/eu/kanade/tachiyomi/extension/tr/yaoiflix/YaoiFlix.kt:8 |
| src/tr/yaoimangaoku | tr | 4161874521076039470 | madara | multisrc | passed |  | src/tr/yaoimangaoku |
| src/tr/zenithscans | tr | 1669762383546832433 | mangathemesia | multisrc | passed |  | src/tr/zenithscans |
| src/uk/comixtopia | uk | 7425856965491574725 |  |  | manual | custom_interceptor_or_protocol | src/uk/comixtopia/src/eu/kanade/tachiyomi/extension/uk/comixtopia/ComixTopia.kt:8 |
| src/uk/dgmanga | uk | 8158890639660553015 |  |  | manual | unresolved_search_request | src/uk/dgmanga/src/eu/kanade/tachiyomi/extension/uk/dgmanga/DGManga.kt:12 |
| src/uk/faust | uk | 4199586547771751025 |  |  | manual | custom_interceptor_or_protocol | src/uk/faust/src/eu/kanade/tachiyomi/extension/uk/faust/AuthInterceptor.kt:14 |
| src/uk/hentaiukr | uk | 5052992189555849567 |  |  | manual | custom_interceptor_or_protocol | src/uk/hentaiukr/src/eu/kanade/tachiyomi/extension/uk/hentaiukr/HentaiUkr.kt:9 |
| src/uk/honeymanga | uk | 4712783922379490416 |  |  | manual | unresolved_search_request | src/uk/honeymanga/src/eu/kanade/tachiyomi/extension/uk/honeymanga/HoneyManga.kt:15 |
| src/uk/mangainua | uk | 7444761572611117628 |  |  | manual | unresolved_search_request | src/uk/mangainua/src/eu/kanade/tachiyomi/extension/uk/mangainua/Mangainua.kt:13 |
| src/uk/mangarama | uk | 2988064575635454860 | madara |  | manual | custom_kotlin_override | src/uk/mangarama/src/eu/kanade/tachiyomi/extension/uk/mangarama/Mangarama.kt:61 |
| src/uk/zenko | uk | 8431849810637608898 |  |  | manual | unresolved_search_request | src/uk/zenko/src/eu/kanade/tachiyomi/extension/uk/zenko/Zenko.kt:13 |
| src/vi/ariverse | vi | 4480433466073326866 |  |  | manual | custom_interceptor_or_protocol | src/vi/ariverse/src/eu/kanade/tachiyomi/extension/vi/ariverse/Ariverse.kt:14 |
| src/vi/cotruyenday | vi | 6522965402984639110 |  |  | manual | unsupported_crypto_flow | src/vi/cotruyenday/src/eu/kanade/tachiyomi/extension/vi/cotruyenday/CoTruyenDay.kt:9 |
| src/vi/cuutruyen | vi | 8222087175453285202 |  |  | blocked | native_bitmap_descramble | src/vi/cuutruyen/src/eu/kanade/tachiyomi/extension/vi/cuutruyen/ImageInterceptor.kt:3 |
| src/vi/cuutruyenmoe | vi | 3973269831131863421 |  | transpiled | passed |  | src/vi/cuutruyenmoe |
| src/vi/damconuong | vi | 2680345917627448572 |  |  | blocked | blocked_webview | src/vi/damconuong/src/eu/kanade/tachiyomi/extension/vi/damconuong/DamCoNuong.kt:344 |
| src/vi/daomeoden | vi | 3635786412332322062 |  |  | manual | unresolved_search_request | src/vi/daomeoden/src/eu/kanade/tachiyomi/extension/vi/daomeoden/DaoMeoDen.kt:9 |
| src/vi/dede | vi | 9145562989892633100 |  |  | manual | unresolved_search_request | src/vi/dede/src/eu/kanade/tachiyomi/extension/vi/dede/DeDe.kt:8 |
| src/vi/dilib | vi | 4436086462808946847 |  |  | manual | unresolved_search_request | src/vi/dilib/src/eu/kanade/tachiyomi/extension/vi/dilib/Dilib.kt:9 |
| src/vi/doctruyen3q | vi | 6168143505244976507 | wpcomics |  | manual | custom_kotlin_override | src/vi/doctruyen3q/src/eu/kanade/tachiyomi/extension/vi/doctruyen3q/DocTruyen3Q.kt:57 |
| src/vi/doctruyen5s | vi | 7595811359698226104 | liliana | multisrc | passed |  | src/vi/doctruyen5s |
| src/vi/dualeotruyen | vi | 1039830224122325226 |  |  | blocked | blocked_webview | src/vi/dualeotruyen/src/eu/kanade/tachiyomi/extension/vi/dualeotruyen/DuaLeoTruyen.kt:152 |
| src/vi/fapmanga | vi | 8874628939406641898 |  |  | manual | unresolved_search_request | src/vi/fapmanga/src/eu/kanade/tachiyomi/extension/vi/fapmanga/FapManga.kt:9 |
| src/vi/fastscan | vi | 4353548193024198457 |  | transpiled | passed |  | src/vi/fastscan |
| src/vi/goctruyentranhvui | vi | 2831859393730435398 |  |  | blocked | blocked_webview | src/vi/goctruyentranhvui/src/eu/kanade/tachiyomi/extension/vi/goctruyentranhvui/GocTruyenTranhVui.kt:220 |
| src/vi/hangtruyenonline | vi | 2658264403201402304 |  |  | manual | unresolved_search_request | src/vi/hangtruyenonline/src/eu/kanade/tachiyomi/extension/vi/hangtruyenonline/HangTruyenOnline.kt:8 |
| src/vi/hentaibox | vi | 3202486731583021190 |  | transpiled | passed |  | src/vi/hentaibox |
| src/vi/hentaicube | vi | 823638192569572166 | madara |  | manual | custom_kotlin_override | src/vi/hentaicube/src/eu/kanade/tachiyomi/extension/vi/hentaicube/HentaiCB.kt:27 |
| src/vi/hentaivnreal | vi | 5224418916443206491 |  | transpiled | passed |  | src/vi/hentaivnreal |
| src/vi/hentaivnx | vi | 5268102422164410592 |  |  | manual | custom_page_logic | src/vi/hentaivnx/src/eu/kanade/tachiyomi/extension/vi/hentaivnx/HentaiVNx.kt:9 |
| src/vi/hongtrateam | vi | 3484418618819034374 | madara | multisrc | passed |  | src/vi/hongtrateam |
| src/vi/hv2tcomics | vi | 8944173268012372984 |  |  | blocked | blocked_bitmap_drm | src/vi/hv2tcomics/src/eu/kanade/tachiyomi/extension/vi/hv2tcomics/HV2TComics.kt:6 |
| src/vi/jellycomics | vi | 4660543217906056734 | madara |  | manual | custom_kotlin_override | src/vi/jellycomics/src/eu/kanade/tachiyomi/extension/vi/jellycomics/JellyComics.kt:49 |
| src/vi/khotruyen | vi | 2875382840805308911 |  |  | manual | unresolved_search_request | src/vi/khotruyen/src/eu/kanade/tachiyomi/extension/vi/khotruyen/KhoTruyen.kt:12 |
| src/vi/kirakira | vi | 6706783596626868301 |  |  | manual | unresolved_search_request | src/vi/kirakira/src/eu/kanade/tachiyomi/extension/vi/kirakira/KiraKira.kt:13 |
| src/vi/lavibitwindroom | vi | 8113403657936436136 |  |  | manual | custom_interceptor_or_protocol | src/vi/lavibitwindroom/src/eu/kanade/tachiyomi/extension/vi/lavibitwindroom/LavibitWindroom.kt:8 |
| src/vi/leesincomic | vi | 6354355596871688542 |  |  | manual | custom_interceptor_or_protocol | src/vi/leesincomic/src/eu/kanade/tachiyomi/extension/vi/leesincomic/LeesinComic.kt:8 |
| src/vi/loppytoon | vi | 6580420139533147522 |  | transpiled | passed |  | src/vi/loppytoon |
| src/vi/lorangeteam | vi | 7564037529443123547 |  |  | manual | unresolved_search_request | src/vi/lorangeteam/src/eu/kanade/tachiyomi/extension/vi/lorangeteam/LorangeTeam.kt:7 |
| src/vi/luottruyen | vi | 6560112192335153780 | wpcomics |  | manual | custom_kotlin_override | src/vi/luottruyen/src/eu/kanade/tachiyomi/extension/vi/luottruyen/LuotTruyen.kt:50 |
| src/vi/luvaholic | vi | 1369379704953903278 |  |  | blocked | blocked_webview | src/vi/luvaholic/src/eu/kanade/tachiyomi/extension/vi/luvaholic/Luvaholic.kt:54 |
| src/vi/luvevaland | vi | 4980383988041274982 |  |  | manual | custom_interceptor_or_protocol | src/vi/luvevaland/src/eu/kanade/tachiyomi/extension/vi/luvevaland/LuvEvaLand.kt:8 |
| src/vi/lxhentai | vi | 6495630445796108150 |  |  | manual | unresolved_search_request | src/vi/lxhentai/src/eu/kanade/tachiyomi/extension/vi/lxhentai/LxHentai.kt:12 |
| src/vi/lxmangaorg | vi | 2252098186268656747 |  |  | manual | unresolved_search_request | src/vi/lxmangaorg/src/eu/kanade/tachiyomi/extension/vi/lxmangaorg/LxMangaOrg.kt:9 |
| src/vi/mangamori | vi | 5806092734120749569 |  |  | blocked | native_bitmap_descramble | src/vi/mangamori/src/eu/kanade/tachiyomi/extension/vi/mangamori/ImageInterceptor.kt:3 |
| src/vi/medamtruyen | vi | 1359904074588349344 | koi |  | manual | unsupported_crypto_flow | src/vi/medamtruyen/src/eu/kanade/tachiyomi/extension/vi/medamtruyen/MeDamTruyen.kt:1 |
| src/vi/mehentai | vi | 1503074002208879050 | manhwaz |  | manual | unsupported_theme | src/vi/mehentai/build.gradle.kts:11 |
| src/vi/meosss | vi | 6733296438137670174 | initmanga |  | blocked | native_bitmap_descramble | lib-multisrc/initmanga/src/eu/kanade/tachiyomi/multisrc/initmanga/ImageProtector.kt:3 |
| src/vi/meosua | vi | 2280384130624669648 |  | transpiled | passed |  | src/vi/meosua |
| src/vi/mimi | vi | 2558772350527638641 |  |  | manual | unresolved_json_mapping | src/vi/mimi/src/eu/kanade/tachiyomi/extension/vi/mimi/MiMi.kt:9 |
| src/vi/mimihentai | vi | 8070257113818912648 |  |  | manual | custom_interceptor_or_protocol | src/vi/mimihentai/src/eu/kanade/tachiyomi/extension/vi/mimihentai/MiMiHentai.kt:8 |
| src/vi/minotruyen | vi | 1911829101129863006 |  |  | blocked | native_bitmap_descramble | src/vi/minotruyen/src/eu/kanade/tachiyomi/extension/vi/minotruyen/ImageInterceptor.kt:3 |
| src/vi/minotruyen | vi | 3751671803647824606 |  |  | blocked | native_bitmap_descramble | src/vi/minotruyen/src/eu/kanade/tachiyomi/extension/vi/minotruyen/ImageInterceptor.kt:3 |
| src/vi/minotruyen | vi | 5865133728324986123 |  |  | blocked | native_bitmap_descramble | src/vi/minotruyen/src/eu/kanade/tachiyomi/extension/vi/minotruyen/ImageInterceptor.kt:3 |
| src/vi/moetruyen | vi | 8689080191405841403 | bfang |  | blocked | blocked_signed_reader | lib-multisrc/bfang/src/eu/kanade/tachiyomi/multisrc/bfang/Dto.kt:27 |
| src/vi/navyteam | vi | 2905603390871515946 |  |  | manual | unresolved_json_mapping | src/vi/navyteam/src/eu/kanade/tachiyomi/extension/vi/navyteam/NavyTeam.kt:8 |
| src/vi/nettruyenco | vi | 3563992092786616290 | wpcomics | multisrc | passed |  | src/vi/nettruyenco |
| src/vi/nettruyens | vi | 6085559443545258070 | wpcomics |  | manual | custom_kotlin_override | src/vi/nettruyens/src/eu/kanade/tachiyomi/extension/vi/nettruyens/NetTruyenS.kt:45 |
| src/vi/nettruyenviet | vi | 3975552840628459451 | wpcomics |  | manual | custom_kotlin_override | src/vi/nettruyenviet/src/eu/kanade/tachiyomi/extension/vi/nettruyenviet/NetTruyenViet.kt:47 |
| src/vi/nettruyenx | vi | 3129953610837449394 | wpcomics | multisrc | passed |  | src/vi/nettruyenx |
| src/vi/nettruyenzz | vi | 5943473010697489064 |  |  | manual | unresolved_search_request | src/vi/nettruyenzz/src/eu/kanade/tachiyomi/extension/vi/nettruyenzz/NetTruyenZZ.kt:8 |
| src/vi/nhattruyen | vi | 6861496002170366525 | wpcomics | multisrc | passed |  | src/vi/nhattruyen |
| src/vi/otakusic | vi | 4694155353004433186 |  |  | manual | unresolved_search_request | src/vi/otakusic/src/eu/kanade/tachiyomi/extension/vi/otakusic/Otakusic.kt:8 |
| src/vi/panomic | vi | 5418027692230441919 | koi |  | manual | custom_kotlin_override | src/vi/panomic/src/eu/kanade/tachiyomi/extension/vi/panomic/Panomic.kt:31 |
| src/vi/quadaocute | vi | 8445264442348647171 | madara | multisrc | passed |  | src/vi/quadaocute |
| src/vi/roadsteam | vi | 7171061492842070313 | madara | multisrc | passed |  | src/vi/roadsteam |
| src/vi/ruahapchanhday | vi | 7438489045468990067 | madara | multisrc | passed |  | src/vi/ruahapchanhday |
| src/vi/sangchanhteam | vi | 3763639620364244824 | initmanga |  | blocked | native_bitmap_descramble | lib-multisrc/initmanga/src/eu/kanade/tachiyomi/multisrc/initmanga/ImageProtector.kt:3 |
| src/vi/sanyteam | vi | 5675386432395414474 |  |  | manual | unresolved_search_request | src/vi/sanyteam/src/eu/kanade/tachiyomi/extension/vi/sanyteam/SanyTeam.kt:7 |
| src/vi/sayhentai | vi | 4370817879994829481 | manhwaz |  | manual | unsupported_theme | src/vi/sayhentai/build.gradle.kts:11 |
| src/vi/seikowo | vi | 3049157397733640125 |  |  | manual | unsupported_crypto_flow | src/vi/seikowo/src/eu/kanade/tachiyomi/extension/vi/seikowo/Seikowo.kt:9 |
| src/vi/sinhsieusao | vi | 4780099289691520887 |  |  | manual | unresolved_search_request | src/vi/sinhsieusao/src/eu/kanade/tachiyomi/extension/vi/sinhsieusao/SinhSieuSao.kt:9 |
| src/vi/soaicacomic | vi | 1014180023829533732 | koi |  | manual | unsupported_crypto_flow | src/vi/soaicacomic/src/eu/kanade/tachiyomi/extension/vi/soaicacomic/SoaiCaComic.kt:1 |
| src/vi/suicaodex | vi | 7951014720451165454 |  |  | manual | unresolved_search_request | src/vi/suicaodex/src/eu/kanade/tachiyomi/extension/vi/suicaodex/SuicaoDex.kt:9 |
| src/vi/teamlanhlung | vi | 1832370231745386795 | koi |  | manual | unsupported_crypto_flow | src/vi/teamlanhlung/src/eu/kanade/tachiyomi/extension/vi/teamlanhlung/TeamLanhLung.kt:1 |
| src/vi/teletruyen | vi | 7833855011739264901 |  |  | manual | unresolved_search_request | src/vi/teletruyen/src/eu/kanade/tachiyomi/extension/vi/teletruyen/TeleTruyen.kt:9 |
| src/vi/thegioitruyen | vi | 8289200729363633299 |  | transpiled | passed |  | src/vi/thegioitruyen |
| src/vi/thienthaitruyen | vi | 4424472966200672277 |  |  | manual | unresolved_search_request | src/vi/thienthaitruyen/src/eu/kanade/tachiyomi/extension/vi/thienthaitruyen/ThienThaiTruyen.kt:8 |
| src/vi/toptruyen | vi | 1166901607721102706 | wpcomics |  | manual | custom_kotlin_override | src/vi/toptruyen/src/eu/kanade/tachiyomi/extension/vi/toptruyen/TopTruyen.kt:58 |
| src/vi/truyen18 | vi | 7451996450063331380 |  |  | manual | unresolved_search_request | src/vi/truyen18/src/eu/kanade/tachiyomi/extension/vi/truyen18/Truyen18.kt:8 |
| src/vi/truyenggvn | vi | 3763163116691059571 |  | transpiled | passed |  | src/vi/truyenggvn |
| src/vi/truyenhentai18 | vi | 6484094278517548634 |  |  | manual | unresolved_search_request | src/vi/truyenhentai18/src/eu/kanade/tachiyomi/extension/vi/truyenhentai18/TruyenHentai18.kt:8 |
| src/vi/truyenhentaiz | vi | 7162158808407514407 |  | transpiled | passed |  | src/vi/truyenhentaiz |
| src/vi/truyenqq | vi | 2553532324170433933 |  |  | manual | unresolved_search_request | src/vi/truyenqq/src/eu/kanade/tachiyomi/extension/vi/truyenqq/TruyenQQ.kt:9 |
| src/vi/truyenqqvn | vi | 5606661657341898331 |  | transpiled | passed |  | src/vi/truyenqqvn |
| src/vi/truyentranhdammy | vi | 3809566188515992024 | madara | multisrc | passed |  | src/vi/truyentranhdammy |
| src/vi/truyentuoitho | vi | 401563321854321005 | madara |  | manual | custom_kotlin_override | src/vi/truyentuoitho/src/eu/kanade/tachiyomi/extension/vi/truyentuoitho/TruyenTuoiTho.kt:18 |
| src/vi/truyentvn | vi | 3322517246209230294 |  |  | manual | custom_post_body | src/vi/truyentvn/src/eu/kanade/tachiyomi/extension/vi/truyentvn/TruyenTVN.kt:10 |
| src/vi/tuitruyen | vi | 4438807780413463687 | bfang |  | blocked | blocked_signed_reader | lib-multisrc/bfang/src/eu/kanade/tachiyomi/multisrc/bfang/Dto.kt:27 |
| src/vi/tulinhtruyen | vi | 5308336236041321626 |  |  | manual | custom_interceptor_or_protocol | src/vi/tulinhtruyen/src/eu/kanade/tachiyomi/extension/vi/tulinhtruyen/TuLinhTruyen.kt:13 |
| src/vi/tusachxinhxinh | vi | 8868105176150575136 | koi |  | manual | custom_kotlin_override | src/vi/tusachxinhxinh/src/eu/kanade/tachiyomi/extension/vi/tusachxinhxinh/TuSachXinhXinh.kt:19 |
| src/vi/ungtycomics | vi | 6630877766973917674 |  |  | manual | unresolved_search_request | src/vi/ungtycomics/src/eu/kanade/tachiyomi/extension/vi/ungtycomics/UngTyComics.kt:7 |
| src/vi/vietmanhwa | vi | 242689715978074590 |  |  | manual | unresolved_search_request | src/vi/vietmanhwa/src/eu/kanade/tachiyomi/extension/vi/vietmanhwa/VietManhwa.kt:7 |
| src/vi/vihentai | vi | 4004369226840135398 |  |  | manual | custom_interceptor_or_protocol | src/vi/vihentai/src/eu/kanade/tachiyomi/extension/vi/vihentai/ViHentai.kt:12 |
| src/vi/vinahentai | vi | 4572372176917567711 |  |  | manual | unresolved_selectors | src/vi/vinahentai/src/eu/kanade/tachiyomi/extension/vi/vinahentai/VinaHentai.kt:8 |
| src/vi/vitruyen | vi | 2855631357866421200 |  |  | manual | custom_interceptor_or_protocol | src/vi/vitruyen/src/eu/kanade/tachiyomi/extension/vi/vitruyen/ViTruyen.kt:8 |
| src/vi/yurigarden | vi | 2167942958141879673 |  |  | blocked | native_bitmap_descramble | src/vi/yurigarden/src/eu/kanade/tachiyomi/extension/vi/yurigarden/ImageDescrambler.kt:3 |
| src/vi/yurineko | vi | 4413681066613655890 |  |  | manual | custom_interceptor_or_protocol | src/vi/yurineko/src/eu/kanade/tachiyomi/extension/vi/yurineko/ImageDecryptor.kt:6 |
| src/vi/zettruyen | vi | 893747327087652119 |  |  | manual | unresolved_selectors | src/vi/zettruyen/src/eu/kanade/tachiyomi/extension/vi/zettruyen/ZetTruyen.kt:8 |
| src/zh/acgn | zh | 4112040754654708363 |  |  | manual | unresolved_search_request | src/zh/acgn/src/eu/kanade/tachiyomi/extension/zh/acgn/Acgn.kt:9 |
| src/zh/bakamh | zh | 3712194609356981776 | madara |  | manual | custom_kotlin_override | src/zh/bakamh/src/eu/kanade/tachiyomi/extension/zh/bakamh/Bakamh.kt:45 |
| src/zh/baozimanhua | zh | 5724751873601868259 |  |  | blocked | blocked_antibot_pow | src/zh/baozimanhua/src/eu/kanade/tachiyomi/extension/zh/baozimanhua/Baozi.kt:61 |
| src/zh/baozimhorg | zh | 774030471139699415 | goda | zh-template | passed |  | src/zh/baozimhorg |
| src/zh/bh3 | zh | 5943234929466346733 |  |  | manual | unresolved_search_request | src/zh/bh3/src/eu/kanade/tachiyomi/extension/zh/bh3/BH3.kt:7 |
| src/zh/bikamanhua | zh | 8976260719331701966 | mccms | multisrc | passed |  | src/zh/bikamanhua |
| src/zh/bilibilimanga | zh | 3561131545129718586 |  |  | blocked | blocked_image_crypto | src/zh/bilibilimanga/src/eu/kanade/tachiyomi/extension/zh/bilibilimanga/ImageCipher.kt:18 |
| src/zh/bilimanga | zh | 7289707411592168382 |  |  | blocked | native_bitmap_descramble | src/zh/bilimanga/src/eu/kanade/tachiyomi/extension/zh/bilimanga/BiliManga.kt:3 |
| src/zh/bookwalkertw | zh-Hant | 4168719360034135465 |  |  | blocked | blocked_bitmap_drm | src/zh/bookwalkertw/src/eu/kanade/tachiyomi/extension/zh/bookwalkertw/BookWalkerTaiwan.kt:5 |
| src/zh/boylove | zh | 1471112097704477289 |  |  | blocked | native_bitmap_descramble | src/zh/boylove/src/eu/kanade/tachiyomi/extension/zh/boylove/UnscramblerInterceptor.kt:3 |
| src/zh/budingmanhua | zh | 9008068601279275187 |  | transpiled | passed |  | src/zh/budingmanhua |
| src/zh/cartoon18 | zh | 28664779574072063 |  | transpiled | passed |  | src/zh/cartoon18 |
| src/zh/cmanhua | zh | 7460126106933105633 |  | transpiled | passed |  | src/zh/cmanhua |
| src/zh/comicabc | zh | 8110122805257580230 |  |  | blocked | blocked_dynamic_js | src/zh/comicabc/src/eu/kanade/tachiyomi/extension/zh/comicabc/Comicabc.kt:158 |
| src/zh/creativecomic | zh-Hant | 8346821279138091413 |  |  | blocked | blocked_image_crypto | src/zh/creativecomic/src/eu/kanade/tachiyomi/extension/zh/creativecomic/Creativecomic.kt:87 |
| src/zh/dm5 | zh | 293789630396851172 | dm5 | multisrc | passed |  | src/zh/dm5 |
| src/zh/dogemanga | zh | 5682212339981773078 |  | transpiled | passed |  | src/zh/dogemanga |
| src/zh/dongmanmanhua | zh-Hans | 4222375517460530289 |  | transpiled | passed |  | src/zh/dongmanmanhua |
| src/zh/dumanwu | zh | 7167507050606280098 | mmlook | multisrc | passed |  | src/zh/dumanwu |
| src/zh/eighteenmanhua | zh | 5706270060628375954 | goda | multisrc | passed |  | src/zh/eighteenmanhua |
| src/zh/guazimanhua | zh | 9103931521355991619 |  | transpiled | passed |  | src/zh/guazimanhua |
| src/zh/hanabimanga | zh | 6689953277839268159 |  |  | blocked | native_bitmap_descramble | src/zh/hanabimanga/src/eu/kanade/tachiyomi/extension/zh/hanabimanga/TileScrambleInterceptor.kt:3 |
| src/zh/hanime1 | zh | 2853734405579058222 |  |  | manual | custom_page_logic | src/zh/hanime1/src/eu/kanade/tachiyomi/extension/zh/hanime1/Hanime1.kt:7 |
| src/zh/hanman18 | zh | 5092568988625041973 | manga18 | multisrc | passed |  | src/zh/hanman18 |
| src/zh/hcomic | zh | 984224034780344743 |  | zh-template | passed |  | src/zh/hcomic |
| src/zh/hentaiclub | zh | 8618065660246087865 |  | transpiled | passed |  | src/zh/hentaiclub |
| src/zh/hikarinagi | zh | 3266193817034354049 |  |  | blocked | blocked_image_crypto | src/zh/hikarinagi/src/eu/kanade/tachiyomi/extension/zh/hikarinagi/ImageInterceptor.kt:11 |
| src/zh/huakacomic | zh | 7060339542565623367 |  |  | manual | unresolved_search_request | src/zh/huakacomic/src/eu/kanade/tachiyomi/extension/zh/huakacomic/HuakaComic.kt:8 |
| src/zh/ikanmh | zh | 8826152585666516354 |  | transpiled | passed |  | src/zh/ikanmh |
| src/zh/ikmmh | zh | 1793919771803569726 |  |  | manual | unresolved_selectors | src/zh/ikmmh/src/eu/kanade/tachiyomi/extension/zh/ikmmh/Ikmmh.kt:10 |
| src/zh/iqiyi | zh-Hans | 2198877009406729694 |  | zh-template | passed |  | src/zh/iqiyi |
| src/zh/jcomic | zh | 7044663852863780949 |  |  | manual | custom_interceptor_or_protocol | src/zh/jcomic/src/eu/kanade/tachiyomi/extension/zh/jcomic/JComic.kt:9 |
| src/zh/jinmantiantang | zh | 6286738698187452081 |  |  | blocked | blocked_image_crypto | src/zh/jinmantiantang/src/eu/kanade/tachiyomi/extension/zh/jinmantiantang/Jinmantiantang.kt:68 |
| src/zh/jisumanhua | zh | 5956868889603176745 | dm5 | multisrc | passed |  | src/zh/jisumanhua |
| src/zh/jiuermanhua | zh | 1520913911854846698 | sinmh | multisrc | passed |  | src/zh/jiuermanhua |
| src/zh/jiulingmanhua | zh | 491516884240375076 | sinmh | multisrc | passed |  | src/zh/jiulingmanhua |
| src/zh/kanman | zh | 3710922009941786183 |  | zh-template | passed |  | src/zh/kanman |
| src/zh/kaobeimanhua | zh | 4455255049118963922 |  | zh-template | passed |  | src/zh/kaobeimanhua |
| src/zh/komiic | zh | 792932060924485302 |  | zh-template | passed |  | src/zh/komiic |
| src/zh/kuaikanmanhua | zh-Hans | 8099870292642776005 |  | zh-template | passed |  | src/zh/kuaikanmanhua |
| src/zh/kutoon | zh | 8188863535950556752 |  |  | blocked | blocked_image_crypto | src/zh/kutoon/src/eu/kanade/tachiyomi/extension/zh/kutoon/ImageDecryptInterceptor.kt:6 |
| src/zh/kutoon | zh-Hant | 3874256377332050007 |  |  | blocked | blocked_image_crypto | src/zh/kutoon/src/eu/kanade/tachiyomi/extension/zh/kutoon/ImageDecryptInterceptor.kt:6 |
| src/zh/longjinman | zh | 1967300925218548785 |  | transpiled | passed |  | src/zh/longjinman |
| src/zh/manben | zh | 892336160513258160 |  | zh-template | passed |  | src/zh/manben |
| src/zh/mangabz | zh | 5234610795363016972 |  | zh-template | passed |  | src/zh/mangabz |
| src/zh/mangaxiaosi | zh | 1939536259784675646 |  | transpiled | passed |  | src/zh/mangaxiaosi |
| src/zh/manhuadui | zh | 1637952806167036168 | sinmh | multisrc | passed |  | src/zh/manhuadui |
| src/zh/manhuagui | zh | 7057750772596492765 |  | zh-template | passed |  | src/zh/manhuagui |
| src/zh/manhuamanga | zh | 325122966187249774 | mccms | multisrc | passed |  | src/zh/manhuamanga |
| src/zh/manhuaren | zh | 3616827811449702173 |  |  | manual | unsupported_crypto_flow | src/zh/manhuaren/src/eu/kanade/tachiyomi/extension/zh/manhuaren/ErrorResponseInterceptor.kt:7 |
| src/zh/manhuashe | zh | 6230622879116184108 |  | transpiled | passed |  | src/zh/manhuashe |
| src/zh/manhuawu | zh | 3279300917142951720 | mccms | multisrc | passed |  | src/zh/manhuawu |
| src/zh/manwa | zh | 1795888684783606321 |  |  | blocked | blocked_image_crypto | src/zh/manwa/src/eu/kanade/tachiyomi/extension/zh/manwa/Manwa.kt:48 |
| src/zh/manwamanhua | zh | 287323144843032723 |  |  | blocked | blocked_image_crypto | src/zh/manwamanhua/src/eu/kanade/tachiyomi/extension/zh/manwamanhua/ManwaManhua.kt:22 |
| src/zh/manwame | zh | 3063699099268303956 |  | zh-template | passed |  | src/zh/manwame |
| src/zh/mh1234 | zh | 7895725080195720063 |  | zh-template | passed |  | src/zh/mh1234 |
| src/zh/mh160 | zh | 8202483679232242177 |  | zh-template | passed |  | src/zh/mh160 |
| src/zh/mhkami | zh | 2266629538225145461 |  | transpiled | passed |  | src/zh/mhkami |
| src/zh/miaoqu | zh | 116946528518438525 | mccms |  | manual | custom_kotlin_override | src/zh/miaoqu/src/eu/kanade/tachiyomi/extension/zh/miaoqu/Miaoqu.kt:44 |
| src/zh/mikagogo | zh | 32954900499175308 |  | transpiled | passed |  | src/zh/mikagogo |
| src/zh/mycomic | zh | 9119537447562549661 |  |  | manual | unresolved_search_request | src/zh/mycomic/src/eu/kanade/tachiyomi/extension/zh/mycomic/MyComic.kt:10 |
| src/zh/nnhanman | zh | 6412117657297236190 |  | transpiled | passed |  | src/zh/nnhanman |
| src/zh/noyacg | zh-Hant | 6492346234228542735 |  |  | manual | custom_interceptor_or_protocol | src/zh/noyacg/src/eu/kanade/tachiyomi/extension/zh/noyacg/NoyAcg.kt:12 |
| src/zh/picacomic | zh | 5768337869316468367 |  |  | manual | custom_interceptor_or_protocol | src/zh/picacomic/src/eu/kanade/tachiyomi/extension/zh/picacomic/Picacomic.kt:14 |
| src/zh/qimanwu | zh | 7006651283942614505 | mccms | multisrc | passed |  | src/zh/qimanwu |
| src/zh/rehanman | zh | 3287185930964993142 |  |  | manual | custom_interceptor_or_protocol | src/zh/rehanman/src/eu/kanade/tachiyomi/extension/zh/rehanman/Rehanman.kt:8 |
| src/zh/relamanhua | zh | 5741863568975065801 |  | zh-template | passed |  | src/zh/relamanhua |
| src/zh/roumanwu | zh | 3647420805839021718 |  |  | blocked | blocked_image_crypto | src/zh/roumanwu/src/eu/kanade/tachiyomi/extension/zh/roumanwu/Roumanwu.kt:30 |
| src/zh/rumanhua | zh | 392262758488714109 | mmlook | multisrc | passed |  | src/zh/rumanhua |
| src/zh/rumanhuaunoriginal | zh | 6075779468319464999 |  | zh-template | passed |  | src/zh/rumanhuaunoriginal |
| src/zh/sixmh | zh | 5183325399429659419 | mccms | multisrc | passed |  | src/zh/sixmh |
| src/zh/tencentcomics | zh-Hans | 6353436350537369479 |  |  | blocked | blocked_dynamic_js | src/zh/tencentcomics/src/eu/kanade/tachiyomi/extension/zh/tencentcomics/TencentComics.kt:108 |
| src/zh/terrahistoricus | zh | 4585134706567717130 |  | zh-template | passed |  | src/zh/terrahistoricus |
| src/zh/tibiucomics | zh | 6028517731014373149 | mccms | multisrc | passed |  | src/zh/tibiucomics |
| src/zh/tongli | zh | 5530823947742715441 |  |  | manual | custom_interceptor_or_protocol | src/zh/tongli/src/eu/kanade/tachiyomi/extension/zh/tongli/Tongli.kt:13 |
| src/zh/toptoon | zh | 1680248666203661128 |  |  | manual | unresolved_search_request | src/zh/toptoon/src/eu/kanade/tachiyomi/extension/zh/toptoon/Toptoon.kt:8 |
| src/zh/utifa | zh | 312206349505621113 |  |  | manual | custom_interceptor_or_protocol | src/zh/utifa/src/eu/kanade/tachiyomi/extension/zh/utifa/Utifa.kt:10 |
| src/zh/vomic | zh | 5428862423208834108 |  |  | manual | custom_interceptor_or_protocol | src/zh/vomic/src/eu/kanade/tachiyomi/extension/zh/vomic/SignInterceptor.kt:5 |
| src/zh/wnacg | zh | 6551136894818591762 |  | zh-template | passed |  | src/zh/wnacg |
| src/zh/woaimanhua | zh | 6607897191572493531 |  | transpiled | passed |  | src/zh/woaimanhua |
| src/zh/xipimanhua | zh | 10879178251255350 |  |  | manual | unresolved_selectors | src/zh/xipimanhua/src/eu/kanade/tachiyomi/extension/zh/xipimanhua/XipiManhua.kt:12 |
| src/zh/xsnvshen | zh | 3689013993965722994 |  |  | manual | unresolved_search_request | src/zh/xsnvshen/src/eu/kanade/tachiyomi/extension/zh/xsnvshen/Xsnvshen.kt:8 |
| src/zh/yiqiqimanhua | zh | 4420888243278089080 |  | transpiled | passed |  | src/zh/yiqiqimanhua |
| src/zh/zaimanhua | zh | 524579092615598717 |  | zh-template | passed |  | src/zh/zaimanhua |
| src/zh/zerobyw | zh | 8743284448117690086 |  | transpiled | passed |  | src/zh/zerobyw |
