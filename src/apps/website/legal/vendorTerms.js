// Wheez Vendor Terms and Policy — rendered by screens/LegalPage.jsx on /legal/vendor-terms.
// Block types: p (text), ol / ul (items), table (head + rows). `**x**` marks bold.

export const VENDOR_TERMS = {
  effective: '3 November 2026',
  intro: [
    {
      type: 'p',
      text: 'These terms are a binding contract between **Sendrail Technologies Ltd**, a company registered in Nigeria with the Corporate Affairs Commission and trading as **Wheez** ("Wheez", "we", "us"), and the business that signs up to receive orders through Wheez (the "Vendor", "you").',
    },
    { type: 'p', text: '**Effective date:** 3 November 2026.' },
    {
      type: 'p',
      text: '**How you accept.** You accept this agreement when you do any of the following: sign the Wheez vendor onboarding form, tick the acceptance box in the Wheez Vendor app, or accept your first order. The person who accepts confirms that they are authorised to bind the business.',
    },
    {
      type: 'p',
      text: '**What forms the agreement.** The agreement is made up of three documents. If they conflict, they apply in this order:',
    },
    {
      type: 'ol',
      items: [
        '**Commercial Schedule:** the commercial details agreed with you at onboarding and shown in the Vendor app. These are your Declared Rate, your payout schedule, and any Walk-in Price List or vendor-funded promotion you agree to. It overrides the other documents on commercial points only.',
        '**Part A, Vendor Terms:** the contract terms below.',
        '**Part B, Vendor Operating Policy:** the day-to-day standards for handling orders, which Wheez may update under clause B11.',
      ],
    },
    { type: 'p', text: 'The Wheez Privacy Policy explains how we handle personal data and also applies.' },
  ],
  parts: [
    {
      title: 'Part A: Vendor Terms',
      sections: [
        {
          title: 'A1. Definitions',
          blocks: [
            {
              type: 'ul',
              items: [
                '**Customer:** a person who places an Order through the Wheez customer app.',
                '**Source Platform:** any third-party delivery or ordering app where a Customer builds a cart, such as Chowdeck or Glovo. Wheez is not affiliated with, endorsed by or sponsored by any Source Platform.',
                '**Order:** a request from a Customer for your products that the Customer has paid Wheez for in full and that Wheez sends to you through the Vendor app.',
                '**Payout Price:** the amount you receive for each item in an Order, worked out under clause A4.',
                '**Customer Price:** the price Wheez charges the Customer for the items in an Order.',
                '**Wheez Margin:** the Customer Price minus the Payout Price.',
                '**Delivery Partner:** an independent rider or delivery company that collects Orders from you and delivers them to Customers.',
                '**Declared Rate:** the commission rate you tell us you pay on the Source Platform you use most, recorded in your Commercial Schedule.',
                '**Vendor app:** the Wheez Vendor app, plus the WhatsApp alerts Wheez sends as a backup.',
              ],
            },
          ],
        },
        {
          title: 'A2. How Wheez works',
          blocks: [
            {
              type: 'p',
              text: 'A2.1 Customers build a cart on a Source Platform, upload a screenshot of it to Wheez, and pay Wheez through our payment provider. Wheez checks the cart and sends the paid Order to you.',
            },
            {
              type: 'p',
              text: 'A2.2 You do not upload a menu, prices or stock to Wheez. Your Source Platform listings and your walk-in prices remain your responsibility.',
            },
            {
              type: 'p',
              text: 'A2.3 **You are the seller** of the products in every Order, and you are responsible for them. Wheez provides a technology platform and arranges delivery. Wheez acts as your limited agent for one purpose only: collecting payment from Customers. When a Customer pays Wheez, the Customer\'s payment obligation to you is fully discharged.',
            },
            {
              type: 'p',
              text: 'A2.4 This agreement is not exclusive. You may keep selling on any other platform and to walk-in customers. Wheez does not promise you any number of Orders or any level of income.',
            },
          ],
        },
        {
          title: 'A3. Onboarding and verification',
          blocks: [
            {
              type: 'p',
              text: 'A3.1 Joining Wheez is subject to our approval. We may verify your documents, premises, bank account and the people who run your business. We may decline any application.',
            },
            {
              type: 'p',
              text: 'A3.2 You confirm, and keep confirming for as long as this agreement lasts, that:',
            },
            {
              type: 'ol',
              items: [
                'your business is registered with the Corporate Affairs Commission;',
                'every document and piece of information you give us is true, complete and current;',
                'you hold every licence, permit and registration needed to make and sell your products, including food-handling permits, NAFDAC registration for packaged products where required and, for pharmacies, a valid Pharmacy Council of Nigeria premises licence and a registered superintendent pharmacist;',
                'the bank account you give us belongs to your business or its owner;',
                'your Declared Rate is true; and',
                'joining Wheez and receiving Orders does not breach any agreement you have with a Source Platform or anyone else, including any exclusivity, price-parity or most-favoured-pricing clause. You alone are responsible for checking this.',
              ],
            },
            {
              type: 'p',
              text: 'A3.3 You must tell us within 5 working days if your ownership, address, licences, bank details, Declared Rate or contact persons change. Payouts to a new bank account start only after we verify it.',
            },
            {
              type: 'p',
              text: 'A3.4 **Wheez does not charge an onboarding fee** unless your Commercial Schedule states one. Never pay cash or gifts to any Wheez staff member or field agent. Report any such request to Wheez support.',
            },
          ],
        },
        {
          title: 'A4. Prices and what you receive',
          blocks: [
            { type: 'p', text: 'A4.1 **Payout Price.** For each item in an Order, your Payout Price is:' },
            {
              type: 'ol',
              items: [
                'the price on your Walk-in Price List, if you gave us one and it covers that item; or otherwise',
                'the item\'s price on the Source Platform, as shown in the Customer\'s cart, multiplied by (1 minus your Declared Rate). For example, a ₦7,500 item with a 20% Declared Rate has a Payout Price of ₦6,000.',
              ],
            },
            {
              type: 'p',
              text: 'A4.2 **You confirm the Payout Price on every Order.** The Vendor app shows the total you will receive before you accept. Accepting an Order means you agree to supply it at that amount. If an amount looks wrong, decline the Order or contact Wheez support before accepting.',
            },
            {
              type: 'p',
              text: 'A4.3 **Customer Price.** Wheez sets the Customer Price in its sole discretion. Wheez keeps the Wheez Margin as its fee for customer acquisition, marketing, payment collection, support and use of the platform. You have no claim to the Wheez Margin. You pay no separate commission to Wheez unless your Commercial Schedule says otherwise.',
            },
            {
              type: 'p',
              text: 'A4.4 **Discounts and promotions.** Wheez may offer Customers discounts at its own cost, and these never reduce your Payout Price. A discount you fund applies only if you agree to it in writing or in the Vendor app.',
            },
            {
              type: 'p',
              text: 'A4.5 **Delivery and service fees** that Wheez charges Customers belong to Wheez and its Delivery Partners. You must not charge Customers, Delivery Partners or Wheez anything extra for an Order, such as packaging, change or service charges, unless it is included in the Payout Price.',
            },
          ],
        },
        {
          title: 'A5. Orders',
          blocks: [
            {
              type: 'p',
              text: 'A5.1 Every Order is paid for before you receive it. Do not ask Customers or riders for payment.',
            },
            {
              type: 'p',
              text: 'A5.2 You must accept or decline each Order within the time set in the Vendor Operating Policy, which is currently 3 minutes. An Order not accepted in time is declined automatically, and the Customer is refunded.',
            },
            { type: 'p', text: 'A5.3 When you accept an Order, you must:' },
            {
              type: 'ol',
              items: [
                'supply exactly the items, quantities and options ordered, at the quality and portion size you normally serve walk-in customers;',
                'prepare them safely and hygienically, in line with Part B;',
                'pack them securely and seal the bag as Part B requires; and',
                'have the Order ready within the preparation time you set, or extend it in the Vendor app before that time runs out.',
              ],
            },
            {
              type: 'p',
              text: 'A5.4 **Missing items.** If an item is unavailable, you must report it in the Vendor app before you start preparing the Order. You may offer replacements at their Payout Price. You must never swap an item without the Customer\'s agreement through the Vendor app. Wheez handles any extra payment or refund with the Customer.',
            },
            {
              type: 'p',
              text: 'A5.5 Once you have accepted an Order, you may cancel it only for a genuine reason outside your control, and you must tell Wheez immediately. Part B explains the consequences of cancelling.',
            },
          ],
        },
        {
          title: 'A6. Pickup, handover and delivery',
          blocks: [
            {
              type: 'p',
              text: 'A6.1 When you accept an Order, Wheez sends it to its pool of Delivery Partners. You do not book or pay riders.',
            },
            {
              type: 'p',
              text: 'A6.2 Hand the sealed Order only to the rider shown in the Vendor app, and only after you have checked the order code. If you hand an Order to anyone else, you are responsible for it.',
            },
            {
              type: 'p',
              text: 'A6.3 You are responsible for an Order until you hand it over. After handover, Wheez deals with delivery problems through the Delivery Partner. You remain responsible for any problem caused by what is in the bag, how it was made or how it was packed.',
            },
            {
              type: 'p',
              text: 'A6.4 Delivery Partners are independent of Wheez and of you. Report any rider misconduct to Wheez immediately. Do not pay riders any money for Wheez Orders.',
            },
          ],
        },
        {
          title: 'A7. Payouts',
          blocks: [
            {
              type: 'p',
              text: 'A7.1 Wheez pays you the Payout Price of each completed Order, minus any deductions under A7.4. Payouts go to your verified bank account through Wheez\'s licensed payment provider, on the schedule in your Commercial Schedule (daily or weekly).',
            },
            {
              type: 'p',
              text: 'A7.2 Your first payout is made only after your bank account has been verified and one test Order has been completed.',
            },
            {
              type: 'p',
              text: 'A7.3 The Vendor app shows a statement for every payout. You must raise any dispute about a statement within 14 days of receiving it. After that, the statement is treated as accepted, except where there is an obvious error or fraud.',
            },
            { type: 'p', text: 'A7.4 Wheez may deduct from your payouts:' },
            {
              type: 'ol',
              items: [
                'refunds to Customers for problems attributable to you, as set out in clause B7;',
                'vendor-funded promotions you agreed to;',
                'any overpayment; and',
                'any other amount you owe Wheez under this agreement.',
              ],
            },
            {
              type: 'p',
              text: 'If your payouts do not cover what you owe, you must pay the balance within 7 days of our written request.',
            },
            {
              type: 'p',
              text: 'A7.5 Wheez may hold a payout, in whole or in part, for up to 30 days in any of these cases:',
            },
            {
              type: 'ol',
              items: [
                'we reasonably suspect fraud or a breach of this agreement;',
                'there is an unusual number of complaints about your Orders;',
                'a Customer payment is disputed or reversed; or',
                'a regulator, court or payment provider requires it.',
              ],
            },
            { type: 'p', text: 'We will tell you why, where the law allows.' },
            {
              type: 'p',
              text: 'A7.6 **Taxes.** Each party is responsible for its own taxes. You are responsible for any tax due on your sales of products. Wheez is responsible for any tax due on the Wheez Margin and on the fees it charges Customers. Wheez will deduct and pay over withholding tax wherever the law requires it, and will give you the receipts.',
            },
          ],
        },
        {
          title: 'A8. Compliance and product safety',
          blocks: [
            {
              type: 'p',
              text: 'A8.1 You must comply with every law that applies to your products and premises, including food safety, health, consumer protection, pharmacy, alcohol, environmental and tax laws.',
            },
            {
              type: 'p',
              text: 'A8.2 You must not supply any prohibited product listed in Part B. You must not sell alcohol or tobacco to anyone under 18.',
            },
            {
              type: 'p',
              text: 'A8.3 Pharmacies must dispense prescription-only medicines only against a valid prescription checked by their pharmacist. Wheez\'s own checks never replace the pharmacy\'s professional and legal duties.',
            },
            { type: 'p', text: 'A8.4 You must tell Wheez within 2 hours of learning of any of the following:' },
            {
              type: 'ul',
              items: [
                'a food safety or patient safety incident;',
                'a Customer illness report;',
                'a product recall; or',
                'regulatory action that relates to your products.',
              ],
            },
            { type: 'p', text: 'You must cooperate fully with any investigation.' },
          ],
        },
        {
          title: 'A9. Customer data and confidentiality',
          blocks: [
            {
              type: 'p',
              text: 'A9.1 You receive only the Customer data needed to fulfil an Order: a first name, the order details and, for pharmacies, the prescription. You must:',
            },
            {
              type: 'ol',
              items: [
                'use it only to fulfil that Order and to meet your legal obligations;',
                'never use it to market to the Customer or to contact them outside Wheez;',
                'keep it secure and comply with the Nigeria Data Protection Act 2023; and',
                'tell Wheez within 24 hours of any breach involving Customer data.',
              ],
            },
            {
              type: 'p',
              text: 'A9.2 Each party must keep the other\'s non-public information confidential, and use it only for this agreement. This includes prices, rates, Customer data and platform data. This duty lasts during the agreement and for 3 years after it ends.',
            },
          ],
        },
        {
          title: 'A10. Non-circumvention',
          blocks: [
            {
              type: 'p',
              text: 'While this agreement lasts and for 12 months after it ends, you must not use anything you obtained through Wheez to move Wheez Customers to ordering from you directly, or through another platform. That includes Customer data, order chats, and inserts or flyers placed in Wheez Orders. You must not take payment for a Wheez Order outside Wheez. You may still serve customers who come to you independently.',
            },
          ],
        },
        {
          title: 'A11. Names, logos and content',
          blocks: [
            {
              type: 'p',
              text: 'A11.1 You give Wheez a non-exclusive, royalty-free licence to use your business name, logo, photos and the details you provide, for as long as this agreement lasts. Wheez may use them to show that your store is available on Wheez, to fulfil Orders and to market Wheez. The licence continues for 30 days after the agreement ends so that we can remove your material.',
            },
            {
              type: 'p',
              text: 'A11.2 You confirm that you own this material or have permission to use it, and that using it does not infringe anyone else\'s rights.',
            },
            {
              type: 'p',
              text: 'A11.3 The Wheez name, logo, apps, software and data belong to Sendrail Technologies Ltd. You may use Wheez marketing materials, such as stickers and seals, only as we supply or approve them.',
            },
          ],
        },
        {
          title: 'A12. Indemnity',
          blocks: [
            {
              type: 'p',
              text: 'You will compensate Wheez, its directors, employees and agents for any claim, loss, fine, liability, cost or expense, including reasonable legal fees, arising from any of the following:',
            },
            {
              type: 'ol',
              items: [
                'your products, including contamination, defects, mislabelling, allergens, or injury or illness they cause;',
                'your breach of this agreement or of any law;',
                'any claim by a Source Platform or other third party that your participation in Wheez breaches an agreement between you and them; or',
                'any claim that your names, logos or content infringe someone else\'s rights.',
              ],
            },
          ],
        },
        {
          title: 'A13. Limits on liability',
          blocks: [
            {
              type: 'p',
              text: 'A13.1 Nothing in this agreement limits liability that cannot lawfully be limited. That includes liability for death or personal injury caused by negligence, and liability for fraud.',
            },
            {
              type: 'p',
              text: 'A13.2 Wheez is not liable for loss of profit, revenue, business or goodwill, or for any indirect or consequential loss.',
            },
            {
              type: 'p',
              text: 'A13.3 Wheez\'s total liability to you, for all claims in any 12-month period, is limited to the higher of ₦500,000 and the total Wheez Margin earned on your Orders in the 3 months before the claim arose.',
            },
            {
              type: 'p',
              text: 'A13.4 Wheez does not guarantee that the platform, the Vendor app or delivery will be uninterrupted, error-free or always available.',
            },
          ],
        },
        {
          title: 'A14. Suspension and termination',
          blocks: [
            {
              type: 'p',
              text: 'A14.1 Either party may end this agreement by giving 14 days\' notice in writing or in the Vendor app.',
            },
            {
              type: 'p',
              text: 'A14.2 Wheez may suspend your store, or end this agreement immediately, in any of these cases:',
            },
            {
              type: 'ol',
              items: [
                'you commit a serious breach, or a breach you do not fix within 5 days of notice;',
                'you supply unsafe, counterfeit, expired, illegal or prohibited products, or dispense medicine improperly;',
                'you lose a licence or permit you need;',
                'you give false information or act fraudulently;',
                'the strike thresholds in Part B are reached;',
                'a Source Platform or other third party makes a credible claim that your participation breaches an agreement with them; or',
                'a regulator, court, the law or our payment provider requires it.',
              ],
            },
            {
              type: 'p',
              text: 'A14.3 When the agreement ends, you must still complete every Order you have already accepted. Wheez will pay you what is due, after deductions and any hold under A7.5. Clauses A7.4 to A7.6, A9 to A13, A16 and A17 continue to apply after the agreement ends.',
            },
          ],
        },
        {
          title: 'A15. Changes',
          blocks: [
            {
              type: 'p',
              text: 'Wheez may update Part A or your Commercial Schedule. We will give you at least 30 days\' notice of a material change, through the Vendor app, by WhatsApp or by email. A material change includes any change that reduces how your Payout Price is worked out. If you do not agree to a change, you may end the agreement before it takes effect. If you keep accepting Orders after that date, you accept the change.',
            },
          ],
        },
        {
          title: 'A16. Disputes',
          blocks: [
            {
              type: 'p',
              text: 'A16.1 If a dispute arises, either party may give the other written notice of it. Senior representatives of both parties will then try in good faith to settle it within 30 days of that notice.',
            },
            {
              type: 'p',
              text: 'A16.2 Any dispute not settled within those 30 days will be finally resolved by arbitration under the Arbitration and Mediation Act 2023. There will be a single arbitrator, appointed by the Lagos Court of Arbitration. The arbitration will be seated in Lagos and conducted in English.',
            },
            {
              type: 'p',
              text: 'A16.3 Either party may ask a court of competent jurisdiction for urgent injunctive relief at any time.',
            },
          ],
        },
        {
          title: 'A17. General',
          blocks: [
            {
              type: 'ol',
              items: [
                '**Relationship.** You are an independent business. Nothing in this agreement creates a partnership, joint venture, franchise or employment relationship. The only exception is the limited payment-collection agency in A2.3.',
                '**Governing law.** This agreement is governed by the laws of the Federal Republic of Nigeria.',
                '**Force majeure.** Neither party is liable for delay or failure caused by events beyond its reasonable control. Examples include flooding, civil unrest, government action, and failures of the network, power supply or payment systems. This clause does not excuse any payment obligation.',
                '**Assignment.** You may not transfer this agreement without our written consent. Wheez may transfer it to an affiliate or to a successor of its business.',
                '**Entire agreement.** This agreement is the whole agreement between the parties about its subject matter.',
                '**Severability.** If any part of this agreement is unenforceable, the rest still applies.',
                '**No waiver.** A delay in enforcing a right does not waive it.',
                '**Notices.** Notices to you go to the phone number, WhatsApp number or email address registered on your Vendor account. Notices to Wheez go through the support channel in the Vendor app, or in writing to Sendrail Technologies Ltd at its registered office as recorded with the Corporate Affairs Commission.',
                '**Electronic acceptance.** Accepting this agreement electronically is valid and binding.',
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'Part B: Vendor Operating Policy',
      intro:
        'This policy sets the standards every Vendor must meet on every Order. It forms part of the Vendor Terms.',
      sections: [
        {
          title: 'B1. Response standards',
          blocks: [
            {
              type: 'table',
              head: ['Standard', 'Requirement'],
              rows: [
                ['Accept or decline a new Order', 'Within 3 minutes'],
                ['Acceptance rate (accepted ÷ received, over 7 days)', '95% or higher'],
                [
                  'Order ready on time',
                  'Within the prep time you set, or extended in the Vendor app before it runs out',
                ],
                ['Store status', 'Open / Busy / Closed switch kept accurate at all times'],
                ['Reply to Wheez about a complaint', 'Within 2 hours during opening hours'],
                ['Report a food or patient safety incident', 'Within 2 hours of learning of it'],
              ],
            },
          ],
        },
        {
          title: 'B2. Preparation and packaging',
          blocks: [
            {
              type: 'ol',
              items: [
                'Serve the same recipe, quality and portion size you serve walk-in customers.',
                'Pack hot and cold items separately. Use leak-proof containers for soups, stews and drinks, and keep drinks upright.',
                'Close every bag with a Wheez tamper-evident seal, or with your own sealed packaging if Wheez has approved it.',
                'Label any Order containing nuts, seafood or other common allergens when the Customer\'s notes ask about them.',
                'Tick every item in the Vendor app checklist before you tap Ready.',
                'Taking a photo of the packed Order is recommended. It is your best evidence if there is a complaint.',
              ],
            },
          ],
        },
        {
          title: 'B3. Food safety and hygiene',
          blocks: [
            {
              type: 'ol',
              items: [
                'Keep your premises, equipment and staff to the hygiene standards required by Lagos State and federal law.',
                'Staff who handle food must hold a valid food handler\'s medical certificate where the law requires one.',
                'Never use expired ingredients, or sell food that has been left unsafe.',
                'Keep packaged products registered with NAFDAC where registration is required.',
              ],
            },
          ],
        },
        {
          title: 'B4. Pharmacy rules',
          blocks: [
            {
              type: 'ol',
              items: [
                'A registered pharmacist must supervise every Order.',
                'Prescription-only medicines may be dispensed only after the pharmacist has checked the prescription in the Vendor app. The prescription must be valid, match the patient\'s name and be within date.',
                'Never supply controlled drugs through Wheez.',
                'Keep cold-chain products cold until handover, and pack them with cold packs.',
                'Label every medicine with dosage instructions, as the law and good practice require.',
                'Never supply counterfeit, expired, unregistered or substandard products.',
              ],
            },
          ],
        },
        {
          title: 'B5. Prohibited and restricted products',
          blocks: [
            { type: 'p', text: '**Never supply through Wheez:**' },
            {
              type: 'ul',
              items: [
                'illegal drugs',
                'controlled medicines',
                'weapons',
                'fireworks',
                'counterfeit or stolen goods',
                'recalled products',
                'live animals',
                'any product Wheez tells you in writing is not allowed',
              ],
            },
            {
              type: 'p',
              text: '**Alcohol and tobacco:** allowed only if you hold the required licences. Never supply them to anyone under 18. Wheez instructs Delivery Partners to check ID on delivery.',
            },
          ],
        },
        {
          title: 'B6. Missing items and substitutions',
          blocks: [
            {
              type: 'ol',
              items: [
                'Report a missing item in the Vendor app before you start preparing.',
                'Offer replacements with their Payout Price. Do not start preparing until the Customer has answered, or until the 5-minute response window ends.',
                'Never substitute an item without the Customer\'s agreement through the Vendor app.',
                'If the Customer does not answer, Wheez applies the choice the Customer made at checkout.',
              ],
            },
          ],
        },
        {
          title: 'B7. Who pays for refunds',
          blocks: [
            {
              type: 'p',
              text: 'Wheez decides each complaint fairly, using the photos, the chat, the order code and the delivery records. You can dispute a deduction in the Vendor app within 7 days, with evidence.',
            },
            {
              type: 'table',
              head: ['Problem', 'Who pays', 'Deducted from your payout'],
              rows: [
                ['Item missing or wrong in the bag', 'Vendor', 'Payout Price of the affected items'],
                [
                  'Spoiled, unsafe or poor-quality food',
                  'Vendor',
                  'Payout Price of the affected items, or of the whole Order if it is unfit to eat',
                ],
                [
                  'Leaking or damaged because of poor packaging',
                  'Vendor',
                  'Payout Price of the affected items',
                ],
                [
                  'Vendor cancels after accepting',
                  'Vendor',
                  'Payout Price of the items already supplied is not paid. Repeat cases count as strikes',
                ],
                ['Order not accepted in time, or declined', 'No one (Customer refunded)', 'Nothing'],
                [
                  'Damaged or lost after a sealed, correct handover',
                  'Wheez or the Delivery Partner',
                  'Nothing',
                ],
                ['Late delivery caused by the rider', 'Wheez or the Delivery Partner', 'Nothing'],
                [
                  'Customer changes their mind after you accept',
                  'Wheez\'s decision; Customer may get a partial refund',
                  'Nothing for items you have prepared',
                ],
                [
                  'Order handed to someone other than the assigned rider',
                  'Vendor',
                  'Payout Price of the whole Order',
                ],
              ],
            },
          ],
        },
        {
          title: 'B8. Strikes, pauses and removal',
          blocks: [
            {
              type: 'table',
              head: ['Event', 'What happens'],
              rows: [
                ['3 missed Orders in a row', 'Store paused automatically. Reopen it in the Vendor app'],
                ['Acceptance rate below 90% over 7 days', 'Written warning'],
                [
                  'Each Vendor-caused refund, cancellation after acceptance, or breach of B2 to B6',
                  '1 strike',
                ],
                ['3 strikes in 30 days', 'Store suspended for 7 days'],
                ['6 strikes in 90 days', 'Agreement may be ended'],
                [
                  'Unsafe, counterfeit, expired or prohibited product, improper dispensing, fraud, abuse of a Customer or rider, or taking a Wheez Order off-platform',
                  'Immediate suspension, and the agreement may be ended at once',
                ],
              ],
            },
            {
              type: 'p',
              text: 'Strikes expire 90 days after they are given. You can appeal any strike through the Vendor app within 7 days.',
            },
          ],
        },
        {
          title: 'B9. Payouts and holds',
          blocks: [
            {
              type: 'ol',
              items: [
                'Payouts follow your Commercial Schedule. Daily payouts cover Orders completed the previous day. Weekly payouts cover Monday to Sunday and are paid the following Friday.',
                'If a payout fails because of wrong bank details, Wheez retries once you have corrected them through Wheez support. Wheez does not pay interest on delayed payouts.',
                'Payout holds follow clause A7.5 and last no longer than 30 days unless the law or a regulator requires longer.',
              ],
            },
          ],
        },
        {
          title: 'B10. Conduct',
          blocks: [
            {
              type: 'ol',
              items: [
                'Treat Customers, Delivery Partners and Wheez staff with respect. Keep chats about the Order.',
                'Never share or ask for a Customer\'s or rider\'s phone number. Never send a Customer contact details, flyers or offers to order outside Wheez.',
                'Never offer or accept bribes, gifts or side payments connected with Wheez.',
                'Never say you are partnered with any Source Platform in connection with Wheez, and never use their logos in Wheez Orders.',
              ],
            },
          ],
        },
        {
          title: 'B11. Changes to this policy',
          blocks: [
            {
              type: 'p',
              text: 'Wheez may update this policy by giving you 7 days\' notice in the Vendor app, by WhatsApp or by email. A change needed for safety or legal reasons can take effect immediately. If you keep accepting Orders after a change takes effect, you accept the updated policy.',
            },
          ],
        },
      ],
    },
  ],
  footer: [
    {
      type: 'p',
      text: '**Questions about these terms:** contact Wheez Vendor Support through the support button in the Wheez Vendor app.',
    },
    { type: 'p', text: 'Wheez is a product of Sendrail Technologies Ltd.' },
  ],
};
