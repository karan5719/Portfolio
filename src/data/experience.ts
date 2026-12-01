export interface Experience {
  role: string
  company: string
  location: string
  period: string
  bullets: string[]
}

export const experiences: Experience[] = [
  {
    role: 'AI Systems Evaluation Intern',
    company: 'AirDawg Labs (Caudal AI Labs Private Limited)',
    location: 'Remote',
    period: '2026',
    bullets: [
      'Designed challenging evaluation tasks for LLMs across scientific computing, cybersecurity, and machine learning.',
      'Evaluated model outputs for correctness, reasoning quality, and task performance across technical domains.',
      'Identified reasoning errors and failure cases in complex technical problem-solving tasks.',
      'Contributed structured model evaluations and quality reviews for comparative LLM assessment.',
    ],
  },
  {
    role: 'Research ML Intern',
    company: 'Suvidha Foundation',
    location: 'Remote',
    period: 'Jan 2026 – Mar 2026',
    bullets: [
      'Built an abstractive summarization pipeline using the 300K+ pair NeWSum dataset.',
      'Benchmarked 10+ extractive and abstractive models using ROUGE-1 through ROUGE-4.',
      'Developed a custom LSTM encoder-decoder in PyTorch with an attention mechanism.',
      'Worked with beam-search decoding, tokenization strategies, and sequence-to-sequence evaluation.',
    ],
  },
]
