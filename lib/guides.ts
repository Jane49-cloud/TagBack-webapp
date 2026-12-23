export interface GuideSection {
  heading: string;
  paragraphs: string[];
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  intro: string;
  sections: GuideSection[];
}

export const GUIDES: Guide[] = [
  {
    slug: 'lost-dog-tag-qr-code',
    title: 'Lost Dog Tag With QR Code: How It Works',
    description:
      'How a QR dog tag helps a stranger reach you without seeing your phone number. Setup, privacy, and tips for keeping your dog safe.',
    intro:
      'An engraved metal tag shows a phone number, and that number can be misused. A QR dog tag lets a finder reach you through a private message instead. Here is how it works and how to set it up.',
    sections: [
      {
        heading: 'Why a QR tag beats an engraved tag',
        paragraphs: [
          'An engraved tag usually shows your phone number. Anyone who finds your dog can see it, and it stays visible even after you move or change numbers.',
          'A QR tag only shows a code. When someone scans it with their phone camera, they see a page that asks them to describe where they found your dog. Your message goes to you privately, along with an optional return contact the finder chooses to share.',
        ],
      },
      {
        heading: 'What a finder sees',
        paragraphs: [
          'The finder sees your dog name and category, and your first name. Your email address and phone number are never shown.',
          'When you turn on LOST mode, the page shows a clear warning and any medical or care notes you chose to save, such as allergies or medication. These notes are hidden the rest of the time.',
        ],
      },
      {
        heading: 'Setting up your tag in five minutes',
        paragraphs: [
          'Create an account, choose the pet category, and name your dog. Download the QR code and print a copy for the collar.',
          'Attach the tag to the collar with a sturdy split ring. Print a backup copy of the QR code from your dashboard and keep it in your wallet, in case the collar is lost.',
        ],
      },
      {
        heading: 'Tips for keeping your dog safe',
        paragraphs: [
          'Use a collar that fits snugly, with two fingers of space underneath. Check the tag and ring every month for wear.',
          'Turn on LOST mode as soon as you notice your dog is missing, and check messages from your dashboard or the app. Quick replies make a big difference.',
        ],
      },
    ],
  },
  {
    slug: 'qr-id-tag-for-memory-conditions',
    title: 'QR ID Tag for Dementia and Memory Conditions',
    description:
      'How a QR ID tag can help a family member with memory loss get home safely, and what information to store on it.',
    intro:
      'People living with dementia or other memory conditions can become disoriented. A QR tag on a jacket, bag, or shoe gives a helpful stranger a way to contact family quickly. This guide is general information, not medical advice.',
    sections: [
      {
        heading: 'What the tag does and does not do',
        paragraphs: [
          'A Homuway tag is a communication tool. It lets a finder message the family and, when LOST mode is on, shows the care notes you saved.',
          'It does not replace a medical ID bracelet, emergency care, or a professional care plan. In an emergency, call your local emergency number first.',
        ],
      },
      {
        heading: 'What to save in the care notes',
        paragraphs: [
          'Write the person name, a short description, and the most important health needs, such as "Needs regular medication" or "Speaks slowly, responds well to a calm voice".',
          'Add a clear instruction for finders, such as "Please call family first" and the name of the family contact who can answer. Keep notes short and easy to read on a phone.',
        ],
      },
      {
        heading: 'Where to attach it',
        paragraphs: [
          'Attach the tag to items the person always carries, such as a coat, a walking cane, a bag, or a shoe. Choose a tag that can handle daily wear and washing.',
          'Review the notes every few months, or whenever the care plan changes. Update the tag details in your dashboard, and check that the LOST mode switch works with a test scan.',
        ],
      },
    ],
  },
  {
    slug: 'private-luggage-tag-with-qr',
    title: 'Luggage Tag With QR Code and No Address Visible',
    description:
      'Why a QR luggage tag is safer than a paper tag with your home address, and how to set one up before your next trip.',
    intro:
      'Traditional luggage tags often show your full name, address, and phone number. Anyone who reads them can learn where you live. A QR luggage tag keeps those details private while still helping your bag come home.',
    sections: [
      {
        heading: 'The privacy problem with paper tags',
        paragraphs: [
          'Paper tags with your home address tell strangers that you are away. They can also be read by anyone standing at baggage claim.',
          'A QR tag shows only a code and a name you choose. Your address is never printed on the tag or shown to finders.',
        ],
      },
      {
        heading: 'Before you travel',
        paragraphs: [
          'Activate the tag at least a day before your trip, so you can test the scan. Scan it with a second phone to confirm the page loads and the message form works.',
          'Use a label that helps an airline agent without revealing too much, such as "Black suitcase, blue strap". Keep a backup copy of the QR code in your travel documents folder.',
        ],
      },
      {
        heading: 'If your bag goes missing',
        paragraphs: [
          'Turn on LOST mode from your dashboard or the app. Finders then see a clear warning and can message you right away.',
          'Check messages often, and reply with a safe way to arrange pickup. Never share your home address in public messages.',
        ],
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}
