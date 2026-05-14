/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface LibraryArticle {
  id: string;
  title: string;
  category: 'first-aid' | 'water' | 'survival' | 'equipment';
  content: string;
  tags: string[];
}

export const LIBRARY_DATA: LibraryArticle[] = [
  {
    id: 'basic-first-aid',
    title: 'Basic First Aid Protocol',
    category: 'first-aid',
    content: `
# Basic First Aid Protocol

In an emergency, knowing the basics can save lives. Follow the **DRSABCD** action plan:

1. **D**anger – check for danger to self, bystanders, and the victim.
2. **R**esponse – check for a response (ask name, squeeze shoulders).
3. **S**end for help – call emergency services (SOS button in app).
4. **A**irway – check the airway is clear.
5. **B**reathing – check for normal breathing.
6. **C**PR – start CPR if not breathing.
7. **D**efibrillator – attach an AED if available.

### Treating Wounds
- Apply direct pressure to the wound with a clean cloth.
- Elevate the injured limb if possible.
- Do not remove embedded objects.
    `,
    tags: ['medical', 'emergency', 'cpr']
  },
  {
    id: 'water-purification',
    title: 'Water Purification Methods',
    category: 'water',
    content: `
# Water Purification

Safe drinking water is critical during climate disasters. If tap water is unsafe:

### 1. Boiling
Boiling is the most certain method to kill disease-causing organisms.
- Bring water to a rolling boil for at least 1 minute.
- Let it cool before use.

### 2. Chemical Treatment
Use unscented household liquid chlorine bleach.
- 8 drops (1/8 teaspoon) per gallon of clear water.
- 16 drops per gallon of cloudy water.
- Let stand for 30 minutes.

### 3. Filtration
Use portable water filters that remove bacteria and protozoa.
    `,
    tags: ['water', 'health', 'survival']
  },
  {
    id: 'emergency-bag',
    title: 'The Go-Bag Essentials',
    category: 'equipment',
    content: `
# Survival Go-Bag

Every family member should have a pack ready for immediate evacuation.

### Must-Haves:
- **Water**: One gallon per person per day (3-day supply).
- **Food**: Non-perishable, easy-to-prepare items.
- **Flashlight**: Manual or battery-powered (plus extra batteries).
- **First Aid Kit**: Comprehensive medical supplies.
- **Multi-tool**: Swiss army knife or leatherman.
- **Documents**: Copies of ID, insurance, and medical records in a waterproof bag.
- **Cash**: Small denominations (ATMs may be offline).
    `,
    tags: ['prep', 'equipment', 'gear']
  },
  {
    id: 'flood-survival',
    title: 'Flood Survival Guide',
    category: 'survival',
    content: `
# Flood Survival

Flash floods are the most dangerous natural disaster.

### Before the Flood:
- Identify high ground and evacuation routes.
- Move essential items to upper floors.

### During the Flood:
- **Do not walk through moving water**. 6 inches can knock you over.
- **Do not drive into flooded areas**. Most flood deaths occur in vehicles.
- If caught in a building, move to the highest level. Do not go into a closed attic (you could be trapped).
    `,
    tags: ['flood', 'weather', 'safety']
  }
];
