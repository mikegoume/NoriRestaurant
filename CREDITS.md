# Φωτογραφίες

Όλες οι φωτογραφίες είναι από το [Unsplash](https://unsplash.com) ([Unsplash License](https://unsplash.com/license)) και φορτώνονται απευθείας από το CDN του (`images.unsplash.com`) μέσω του helper `unsplash(id, w)` στο `src/lib/brand-utils.js`. Τα ids ορίζονται στο `src/data/brand.js` → `images`.

Κάθε URL ελέγχθηκε ότι επιστρέφει HTTP 200. Κάθε φωτογραφία ελέγχθηκε οπτικά: δεν έχει αναγνωρίσιμα πρόσωπα, ταμπέλες ή λογότυπα καταστημάτων.

| Θέση (`brand.js`) | Τι δείχνει | Unsplash id | Σελίδα στο Unsplash |
|---|---|---|---|
| `hero` (αρχική, με zoom) | Μεζέδες και ψωμί στο τραπέζι | `1542528180-0c79567c66de` | https://unsplash.com/photos/foods-served-on-plate-with-spices-on-table-IgGFGxULsWg |
| `homeMenu` | Χωριάτικη με φέτα και ρίγανη | `1769481614068-47cfb4d1f125` | https://unsplash.com/photos/greek-salad-with-feta-cheese-tomatoes-and-onions-Dk4RNTHXlAA |
| `homeBook` | Πιάτο και ποτήρι κόκκινο κρασί | `1668971543577-6a9234cadfae` | https://unsplash.com/photos/a-plate-of-food-and-a-glass-of-wine-on-a-table-XnBeyyTTG64 |
| `homeAbout` | Κρέας στη σχάρα με κάρβουνα | `1508615263227-c5d58c1e5821` | https://unsplash.com/photos/gray-metal-tong-and-grilled-meat-with-fire-jeiqzOgwwKU |
| `menuHero` | Ψητά και μεζέδες | `1555939594-58d7cb561ad1` | https://unsplash.com/photos/grilled-meat-and-vegetable-on-the-table-UC0HZdUitWY |
| `aboutHero` | Τραπέζια με καρό τραπεζομάντιλα σε βεράντα | `1561583285-33f3fcf8c760` | https://unsplash.com/photos/white-and-black-tablecloth-K-UpMH3LyGA |
| `aboutDetail` | Ψήσιμο στα κάρβουνα (χέρι, χωρίς πρόσωπο) | `1558030089-02acba3c214e` | https://unsplash.com/photos/person-barbecuing-meat-_aR4l6fj6wQ |
| `bookHero` | Στρωμένο τραπέζι με ποτήρια | `1595311229337-9b538bd7fdb4` | https://unsplash.com/photos/clear-wine-glasses-on-table-ARIBGQwxwwc |
| `contactHero` | Ελαιόλαδο και ελιές | `1474979266404-7eaacbcd87c5` | https://unsplash.com/photos/clear-glass-cruet-bottle-uOBApnN_K7w |
| `contactGrid[0]` | Ελιές | `1698775942613-3e9fc114b2a1` | https://unsplash.com/photos/a-pile-of-green-olives-and-olives-next-to-each-other-RD0iQoLCkPo |
| `contactGrid[1]`, `menuThumbs.mains` | Παϊδάκια στη σχάρα | `1766589152485-9aafd9812a19` | https://unsplash.com/photos/a-close-up-of-grilled-lamb-chops-on-a-platter-V65tvNj3GXI |
| `contactGrid[2]`, `menuThumbs.starters` | Μεζέδες σε μπολ | `1619941862585-cd4fa9a4c2cb` | https://unsplash.com/photos/brown-and-white-dish-on-blue-ceramic-bowl-OwhL1lhzOOI |
| `contactGrid[3]`, `menuThumbs.desserts` | Γλυκό ταψιού | `1779570303629-26bf572fc392` | https://unsplash.com/photos/a-tray-of-golden-brown-baklava-pastries-topped-with-nuts-y3TaDsK0eDo |
| `menuThumbs.starters` | (ίδια με `hero`) | `1542528180-0c79567c66de` | βλ. παραπάνω |
| `menuThumbs.salads` | Χωριάτικη (ίδια με `homeMenu`) | `1769481614068-47cfb4d1f125` | βλ. παραπάνω |
| `menuThumbs.salads` | Σαλάτα με φέτα και ελιές | `1778449532114-430396ada55b` | https://unsplash.com/photos/a-greek-salad-with-feta-cheese-olives-and-cucumbers-25SHQMgsWEQ |
| `menuThumbs.mains` | Παϊδάκια και λουκάνικα | `1766589152283-560b6d0d0fb6` | https://unsplash.com/photos/grilled-lamb-chops-with-sausages-on-wooden-table-YdtVYfZZBy8 |
| `menuThumbs.mains` | Πιατέλα με ψητά | `1771285119318-b342c3ecc51c` | https://unsplash.com/photos/a-large-platter-of-assorted-grilled-meats-and-vegetables-o__sIR_14dA |
| `menuThumbs.desserts` | Κομμάτι γλυκό με φύλλο | `1783199352933-1cbbc176eb0c` | https://unsplash.com/photos/golden-baklava-pastry-filled-with-nuts-and-drenched-in-syrup-DNz2Uk9NOnw |

Σημείωση: η φωτογραφία `aboutHero` είναι τραβηγμένη σε κρητικό λιμάνι αλλά δεν δείχνει κάποιο συγκεκριμένο μαγαζί.
