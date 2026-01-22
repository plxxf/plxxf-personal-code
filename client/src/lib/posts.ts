export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  year: number;
  content: {
    en: string;
    zh: string;
  };
}

export const posts: BlogPost[] = [
  {
    slug: "reflections-on-2025",
    title: "Reflections on 2025",
    date: "Dec 30",
    year: 2025,
    content: {
      en: `
# Reflections on 2025

2025 has been a year of significant growth and change. Working at OpenAI on multimodal efforts has been both challenging and incredibly rewarding.

## Key Takeaways

1. **Focus is everything.** In a world of infinite possibilities, choosing what *not* to do is as important as choosing what to do.
2. **Health comes first.** You can't build great things if you're running on empty.
3. **Community matters.** The people you surround yourself with shape who you become.

## Looking Ahead

As we move into 2026, I'm excited to continue exploring the frontiers of AI and how it can be used to empower human creativity.
      `,
      zh: `
# 2025 年回顾

2025 年是充满成长和变化的一年。在 OpenAI 致力于多模态工作既充满挑战，又极具回报。

## 主要收获

1. **专注就是一切。** 在一个充满无限可能的世界里，选择*不做*什么与选择做什么同样重要。
2. **健康至上。** 如果你精疲力竭，就无法创造出伟大的事物。
3. **社区很重要。** 你周围的人塑造了你。

## 展望未来

随着我们迈入 2026 年，我很高兴能继续探索人工智能的前沿，以及如何利用它来增强人类的创造力。
      `
    }
  },
  {
    slug: "building-better-software",
    title: "Building Better Software",
    date: "Nov 15",
    year: 2025,
    content: {
      en: `
# Building Better Software

Software engineering is as much about people as it is about code. Over the years, I've learned that the best systems are those that are built with empathy for the user and the developer.

## Principles

- **Simplicity:** Keep it simple, stupid (KISS). Complex systems are hard to maintain and prone to errors.
- **Readability:** Code is read much more often than it is written. Write for the next person who will read your code.
- **Testing:** If it's not tested, it's broken.

## Conclusion

Building better software is a continuous journey of learning and improvement.
      `,
      zh: `
# 构建更好的软件

软件工程不仅关乎代码，也关乎人。多年来，我学到最好的系统是那些怀着对用户和开发者的同理心构建的系统。

## 原则

- **简单性：** 保持简单（KISS）。复杂的系统难以维护且容易出错。
- **可读性：** 代码被阅读的次数远多于被编写的次数。为你代码的下一位读者而写。
- **测试：** 如果没有测试，它就是坏的。

## 结论

构建更好的软件是一个持续学习和改进的旅程。
      `
    }
  },
  {
    slug: "the-future-of-ai",
    title: "The Future of AI",
    date: "Oct 01",
    year: 2025,
    content: {
      en: `
# The Future of AI

Artificial Intelligence is rapidly transforming every aspect of our lives. From healthcare to education, the potential applications are limitless.

## Opportunities

- **Personalized Education:** AI can adapt to each student's learning style and pace.
- **Medical Diagnosis:** AI can help doctors diagnose diseases earlier and more accurately.
- **Creative Tools:** AI can augment human creativity, enabling us to create things we never thought possible.

## Challenges

Of course, there are also challenges to overcome, such as bias, safety, and job displacement. But I am optimistic that we can navigate these challenges and build a future where AI benefits everyone.
      `,
      zh: `
# 人工智能的未来

人工智能正在迅速改变我们生活的方方面面。从医疗保健到教育，潜在的应用是无限的。

## 机遇

- **个性化教育：** AI 可以适应每个学生的学习风格和节奏。
- **医疗诊断：** AI 可以帮助医生更早、更准确地诊断疾病。
- **创意工具：** AI 可以增强人类的创造力，使我们能够创造出以前无法想象的事物。

## 挑战

当然，也有一些挑战需要克服，例如偏见、安全和就业替代。但我乐观地认为，我们可以应对这些挑战，建立一个 AI 造福所有人的未来。
      `
    }
  },
  {
    slug: "why-i-love-photography",
    title: "Why I Love Photography",
    date: "Sep 20",
    year: 2024,
    content: {
      en: `
# Why I Love Photography

Photography is more than just taking pictures. It's a way of seeing the world.

## Capturing Moments

Photography allows us to freeze time and capture moments that would otherwise be lost forever.

## Expressing Creativity

It's also a powerful medium for self-expression. Through composition, lighting, and subject matter, we can convey emotions and tell stories.

## Conclusion

Whether you're a professional or a hobbyist, photography is a rewarding pursuit that can enrich your life in many ways.
      `,
      zh: `
# 我为什么热爱摄影

摄影不仅仅是拍照。它是一种观察世界的方式。

## 捕捉瞬间

摄影让我们能够冻结时间，捕捉那些否则将永远消失的瞬间。

## 表达创造力

它也是一种强大的自我表达媒介。通过构图、光线和主题，我们可以传达情感并讲述故事。

## 结论

无论你是专业人士还是业余爱好者，摄影都是一项有益的追求，可以在很多方面丰富你的生活。
      `
    }
  }
];
