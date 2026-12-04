---
title: 'Privacy Policy'
description: 'Privacy policy for Stays, the iPhone app, and the staysapp.fr website: data stored on your iPhone, Apple Maps, the Friends feature, “Erase All My Data” and your GDPR rights.'
lastUpdated: '2026-12-04'
layout: '~/layouts/MarkdownLayout.astro'
---

<!-- Sections 1 to 8: English text of the policy built into the app, version 1.2 (text of December 4, 2026), word for word
     (STAYA/Localizable.xcstrings, sync inactive). Any change is made in the app first,
     then here and in src/pages/privacy.md. -->

This policy applies to the Stays iPhone app and to the staysapp.fr website. Sections 1 to 8 repeat the text shown in the app; sections 9 and 10 cover the website and your options for recourse.

## 1. Publisher and privacy principle

Stays is developed by Hasnen Nourah (an individual based in France).

The app is designed around strict privacy (privacy by design) and local-first operation:

- No account with the publisher is required.
- No third-party tracking, ad profiling or analytics tools are included.
- The publisher doesn't operate any app server to collect, analyze or monetize your stays.
- No in-app purchases or subscriptions: Stays doesn't process any payment data.

## 2. Data stored on your device

Your main data is created and stored on your device, in Stays' private database:

- Hotel stays, dates, cities, countries, room types and currencies.
- Personal notes, memories and personal photos.

Device backup: if you've turned on iCloud Backup for your device (or a computer backup), iOS includes Stays data in that backup, managed by Apple. Stays has no access to it.

It isn't synced between your devices.

Apart from these cases, this data doesn't leave your device, unless you export a CSV file or use Friends: only the fields described in section 4 are then shared.

## 3. Apple Maps services

To search for hotels and display maps, Stays uses only Apple's native MapKit APIs:

- Searches send your text queries directly to Apple's secure servers.
- Stays never collects or requests your device's real-time GPS location.

## 4. Friends: sharing your stays

### Optional and off by default

Friends is available starting with iOS 26. Nothing is published until you enter your first name the first time you open the Friends tab: a 6-digit code is then created and published with that name. A stay can only be read by a person after you accept their request.

### Shared stay information

Once a request is accepted, all your non-cancelled stays (past, current, upcoming) can be read by that friend, and theirs by you: hotel name, city, country, hotel location and time zone, brand, group, stars, dates, times if specified, and two meaningless technical identifiers.

### Never transmitted

Prices, currency and any financial data, photos, notes, memories, booking references, room, platform, travelers, perks, cancellation conditions and loyalty accounts.

### Public profile and friend code

Your code (6 digits, which can therefore be guessed: a request opens nothing without your acceptance), the chosen first name or nickname and the technical address of your share are published in the public database of the Stays iCloud container. Anyone using Stays who knows your code or your profile's technical identifier can read them, along with the opaque identifier of the account that created them. This address gives no access to any stay without your acceptance. The publisher technically has access to this database, administered with Apple's tools.

### iCloud identifiers received with a request

When someone sends you a request, Apple CloudKit sends your device their iCloud name and email or phone number, as applicable. The same applies to your information when you send a request, even if it's declined. Stays doesn't display, store or log them: they stay in memory only while the request is processed. The app links a request to a profile using a hash of the account's opaque identifier. Only send requests to people you trust.

### Where the data is

Your shared stays are in your personal iCloud space and count toward your iCloud storage. Your device keeps your code, your first name, and your friends' first names, codes and share addresses. Your friends' stays are kept in memory only. Stays doesn't operate any server of its own.

### Notifications

Once your code is created and with your consent, CloudKit can send you a neutral alert (“Friends: a friend request or a reply is waiting for you.”) through Apple's notification service. When Stays is active, it replaces it with a more specific local notification, created on your device, which may include the friend's first name. The token is managed by iOS and CloudKit; Stays doesn't read it. These alerts have no guaranteed delay or delivery.

### Control and deletion

Removing a friend cuts access both ways and deletes the copy of their stays; what has already been seen can't be taken back. “Erase All My Data” (Settings) deletes your public profile, your code, your stays zone and your share, leaves received shares and checks the result by reading it back, then erases the data on this iPhone (see section 7).

### Blocking and reporting

“Block” declines a request and blocks the person from your share using CloudKit's mechanism; their future requests are ignored. “Remove and Block” removes a friend both ways and then automatically declines their next request. “Report” prepares an email to [support@staysapp.fr](mailto:support@staysapp.fr) that you send yourself: it contains the person's code and display name, the reason and your details, without any stays or iCloud identity. Each report is reviewed by the publisher within 5 business days, who may delete the public profile concerned; emails are kept for 12 months.

### Previous sharing version (Friends)

If you used the old Friends feature, its data remains in your iCloud until it's deleted: “Erase All My Data” (Settings) finds it, deletes it, checks that nothing is left and leaves old received shares.

## 5. Notifications

All notifications require your prior consent in iOS and can be turned off in your iPhone's Settings.

- Stay reminders: scheduled on your device (default reminders and custom reminders chosen in Settings › Reminders, which can be turned off for each stay). Nothing is sent off the device.
- Friends: see section 4.

## 6. Widgets, Siri and Shortcuts

Home Screen and Lock Screen widgets:

- They display your stays from a copy that Stays saves on your iPhone, in a folder shared only by the app and its widgets (App Group). Neither Stays nor its widgets send it to a server.
- This copy holds, for up to ten current or upcoming stays, an internal identifier, the hotel name, city, country, dates and time zone, plus the year's totals (stays, nights, hotels, cities, countries). It holds no price, booking reference, room, note, photo or friend's data.
- “Erase All My Data” (Settings) also erases this copy.

Siri and Shortcuts:

- “Next Stay”, “View Year Stats”, “Open Stay” and “Add a Stay”: Stays reads and adds your stays on your iPhone. A new hotel is created with its name only, without an Apple Maps search. A stay added this way is like any other (for Friends, see section 4).
- “Copy Reference” and “Copy Address”: the text is written to this iPhone's clipboard only, without Universal Clipboard, and expires automatically after 120 seconds. Anything you've pasted elsewhere stays there.
- Your booking reference and the hotel address are never spoken by Siri, nor sent to a third-party server by the shortcuts.
- Every shortcut requires an unlocked iPhone.
- Siri and Shortcuts are Apple services: your voice requests and the spoken answers (hotel, location, dates, statistics) may be processed by Apple, according to your settings and Apple's privacy policy.

## 7. Rights and portability (GDPR)

In accordance with European data protection regulations:

- Portability: you can export your stays as a CSV file at any time from Settings.
- Erasure: the “Erase All My Data” button (Settings, “Data erasure” section) erases the stays, photos, notes and settings on this iPhone, stops Friends sharing (public profile, code, shared stays, received shares) and deletes your Friends data and old Friends data in iCloud. The data on this iPhone is only erased once the deletion in iCloud has been verified; without a connection, you can erase this iPhone alone and try again later for iCloud. Exports you've already saved aren't affected.

## 8. Contact

For any question about the protection of your personal data:

- Dedicated email: [privacy@staysapp.fr](mailto:privacy@staysapp.fr)
- General support: [support@staysapp.fr](mailto:support@staysapp.fr)

## 9. The staysapp.fr website

- Hosting: the website is hosted on GitHub Pages (GitHub, Inc.). On each visit, the host receives the technical data needed to deliver the pages: IP address, date and time, browser.
- No cookies, no analytics tools, no tracking scripts.
- The website stores nothing in your browser (no cookies, no `localStorage`).

## 10. Complaints

If, after contacting us, you believe your rights are not being respected, you can file a complaint with the CNIL, the French data protection authority: [www.cnil.fr](https://www.cnil.fr/).
