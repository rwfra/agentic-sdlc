export const SECTIONS = [
  {
    id: 'now',
    title: 'Right now',
    intro: 'Nothing here has to be perfect. Take these one at a time.',
    steps: [
      { id: 'pronounced', title: 'Have the death confirmed', help: 'If the death was expected at home, call the doctor or palliative care team. If unexpected, call 911. A doctor or the medical examiner must confirm the death before anything else can happen.' },
      { id: 'family', title: 'Let close family know', help: 'Ask a friend or relative to help make calls so you do not carry this alone.' },
      { id: 'home', title: 'Secure the home', help: 'Ask someone you trust to look after pets, lock up, and collect medications and valuables.' },
    ],
  },
  {
    id: 'arrange',
    title: 'Funeral arrangements',
    intro: 'A funeral home in Alberta can guide you and handle much of this for you.',
    steps: [
      { id: 'will', title: 'Look for a will or written wishes', help: 'Check for a will, pre-paid funeral plan, or instructions about burial, cremation and services. The executor named in the will usually makes the arrangements.' },
      { id: 'funeralhome', title: 'Choose a licensed funeral home', help: 'Alberta funeral providers must be licensed and give you a written price list. You may compare, and you may ask what each item costs.' },
      { id: 'service', title: 'Plan the service', help: 'Decide on burial or cremation, date, place, music, readings, flowers or donations, and who will speak. A funeral director can help.' },
      { id: 'obituary', title: 'Write an obituary', help: 'The funeral home can help place it in newspapers and online. Keep it as short or as long as feels right.' },
    ],
  },
  {
    id: 'paperwork',
    title: 'Paperwork',
    intro: 'Your funeral director usually registers the death for you. Ask them what they will handle.',
    steps: [
      { id: 'registration', title: 'Register the death', help: 'The funeral director files the death registration with Alberta Vital Statistics through a registry agent. You will need the person\u2019s full legal name, birth date, birthplace, parents\u2019 names and Social Insurance Number.' },
      { id: 'certificates', title: 'Order certified death certificates', help: 'Order several copies through an Alberta registry agent. Banks, insurers and pension offices usually each want an original.' },
      { id: 'cpp', title: 'Apply for the CPP death benefit', help: 'Service Canada offers a one-time Canada Pension Plan death benefit. Apply through Service Canada; the funeral director can often help with the form.' },
      { id: 'cancel', title: 'Cancel government benefits and cards', help: 'Notify Service Canada (CPP, Old Age Security), Alberta Health Care, and the registry for the driver\u2019s licence and ID card.' },
    ],
  },
  {
    id: 'afterwards',
    title: 'In the weeks ahead',
    intro: 'There is no rush on most of these. Do them when you are ready.',
    steps: [
      { id: 'estate', title: 'Talk to a lawyer about the estate', help: 'If there is a will, the executor may need to apply for probate at the Alberta Court of King\u2019s Bench. A lawyer can explain what applies.' },
      { id: 'banks', title: 'Contact the bank and insurers', help: 'Ask about accounts, safety deposit boxes, life insurance, pensions and credit cards. Bring the death certificate.' },
      { id: 'cra', title: 'File the final tax return', help: 'The Canada Revenue Agency requires a final return for the year of death. Notify CRA and keep records of income.' },
      { id: 'accounts', title: 'Close accounts and subscriptions', help: 'Phone, utilities, email, social media, memberships and mail forwarding through Canada Post.' },
    ],
  },
]

export const ALL_STEP_IDS = SECTIONS.flatMap((s) => s.steps.map((t) => t.id))
