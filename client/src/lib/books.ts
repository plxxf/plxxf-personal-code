export interface BookReview {
  slug: string;
  title: string;
  author: string;
  rating: number;
  coverColor: string;
  category: string;
  readDate: string; // ISO date string YYYY-MM-DD
  review: {
    en: string;
    zh: string;
  };
}

export const books: BookReview[] = [
  { 
    slug: "atomic-habits",
    title: "Atomic Habits", 
    author: "James Clear", 
    rating: 5, 
    coverColor: "bg-amber-100 text-amber-900", 
    category: "Productivity",
    readDate: "2025-12-15",
    review: {
      en: "A transformative guide on how tiny changes can lead to remarkable results. Clear's framework for building good habits and breaking bad ones is practical and scientifically grounded. The concept of '1% better every day' has fundamentally changed how I approach personal growth.",
      zh: "一本关于微小改变如何带来显著成果的变革性指南。Clear 关于建立好习惯和改掉坏习惯的框架既实用又有科学依据。“每天进步 1%”的概念从根本上改变了我对待个人成长的方式。"
    }
  },
  { 
    slug: "how-big-things-get-done",
    title: "How Big Things Get Done", 
    author: "Bent Flyvbjerg", 
    rating: 5, 
    coverColor: "bg-red-100 text-red-900", 
    category: "Management",
    readDate: "2025-11-20",
    review: {
      en: "An essential read for anyone managing large-scale projects. Flyvbjerg explains why most megaprojects fail (optimism bias, strategic misrepresentation) and how to succeed by 'thinking slow and acting fast'. The modularity principle is particularly insightful for software engineering.",
      zh: "任何管理大型项目的人的必读之作。Flyvbjerg 解释了为什么大多数大型项目会失败（乐观偏差、战略误述），以及如何通过“慢思考，快行动”来取得成功。模块化原则对软件工程特别有启发。"
    }
  },
  { 
    slug: "the-effective-executive",
    title: "The Effective Executive", 
    author: "Peter F. Drucker", 
    rating: 5, 
    coverColor: "bg-green-100 text-green-900", 
    category: "Management",
    readDate: "2025-10-05",
    review: {
      en: "Timeless wisdom on management. Drucker argues that effectiveness is a skill that can be learned. Key takeaways include managing time, focusing on contribution, making strengths productive, and making effective decisions. It's a dense book but worth re-reading every year.",
      zh: "关于管理的永恒智慧。德鲁克认为有效性是一种可以学习的技能。主要收获包括管理时间、关注贡献、发挥优势以及做出有效决策。这是一本内容详实的书，值得每年重读。"
    }
  },
  { 
    slug: "the-emperor-of-all-maladies",
    title: "The Emperor of All Maladies", 
    author: "Siddhartha Mukherjee", 
    rating: 5, 
    coverColor: "bg-rose-100 text-rose-900", 
    category: "Science",
    readDate: "2025-09-12",
    review: {
      en: "A biography of cancer that is both terrifying and hopeful. Mukherjee weaves together history, science, and personal stories to create a compelling narrative about our ongoing battle with this complex disease. It highlights the resilience of the human spirit and the incremental nature of scientific progress.",
      zh: "一部既令人恐惧又充满希望的癌症传记。Mukherjee 将历史、科学和个人故事交织在一起，讲述了我们与这种复杂疾病持续斗争的引人入胜的故事。它突显了人类精神的韧性和科学进步的渐进性。"
    }
  },
  { 
    slug: "anything-you-want",
    title: "Anything You Want", 
    author: "Derek Sivers", 
    rating: 5, 
    coverColor: "bg-pink-100 text-pink-900", 
    category: "Startup",
    readDate: "2025-08-30",
    review: {
      en: "A short, punchy book about entrepreneurship and life. Sivers challenges conventional business wisdom with his own experiences building CD Baby. His philosophy of 'hell yeah or no' and focusing on making customers happy rather than chasing growth is refreshing.",
      zh: "一本关于创业和生活的短小精悍的书。Sivers 用他建立 CD Baby 的经历挑战了传统的商业智慧。他的“要么不做，要做就全力以赴”的哲学，以及专注于让客户满意而不是追求增长的理念，令人耳目一新。"
    }
  },
  { 
    slug: "the-stranger",
    title: "The Stranger", 
    author: "Albert Camus", 
    rating: 5, 
    coverColor: "bg-gray-100 text-gray-900", 
    category: "Fiction",
    readDate: "2025-07-15",
    review: {
      en: "A masterpiece of existentialist literature. Meursault's detachment and the absurdity of his trial force us to confront the meaning of life and societal norms. It's a haunting exploration of the human condition that stays with you long after you finish reading.",
      zh: "存在主义文学的杰作。默尔索的冷漠和他审判的荒谬迫使我们直面生命的意义和社会规范。这是对人类境况的一次令人难忘的探索，读完后久久不能忘怀。"
    }
  }
];
