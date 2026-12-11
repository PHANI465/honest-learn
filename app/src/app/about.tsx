import { router } from "expo-router";
import { Text, View, type TextStyle } from "react-native";
import { Banner, Button, Card, H1, H2, P, Screen } from "../components/ui";
import { openSafely } from "../lib/links";
import { colors } from "../lib/theme";

const REPO = "https://github.com/PHANI465/honest-learn";
const linkStyle: TextStyle = { color: colors.brand, fontSize: 15, fontWeight: "600", textDecorationLine: "underline", paddingVertical: 4 };

/** A link to a page outside the app (only plain https addresses are opened). */
function Out({ href, children }: { href: string; children: string }) {
  return (
    <Text accessibilityRole="link" onPress={() => openSafely(href)} style={linkStyle}>
      {children}
    </Text>
  );
}

/** A short bullet list. */
function List({ items }: { items: string[] }) {
  return (
    <View style={{ gap: 6 }}>
      {items.map((t) => (
        <Text key={t} style={{ color: colors.ink, fontSize: 15, lineHeight: 22 }}>
          {"•  "}
          {t}
        </Text>
      ))}
    </View>
  );
}

/**
 * What this project is, what is in it, how it was made and what is not finished. Public, like the privacy notice: no sign-in needed.
 * Linked from the welcome page and the sign-up screen, so anyone trying the preview can read it first.
 */
export default function About() {
  return (
    <Screen>
      <H1 size={26}>About this project</H1>
      <Banner>
        This is a preview, shared so developers and parents can look around. It has not been reviewed by teachers, child-safety specialists or
        lawyers. You use it at your own risk. Please make up a nickname for any child profile and don't enter real children's details.
      </Banner>

      <Card>
        <H2>What it is</H2>
        <P>
          Honest Learn is a free, ad-free learning app for ages 3 to 18. Its one rule: help, never hand over the answer. A parent creates the
          account, children learn in profiles inside it, and a parent PIN guards anything sensitive. It runs on the web, Android and iPhone.
        </P>
      </Card>

      <Card>
        <H2>What's inside</H2>
        <List
          items={[
            "218 lessons and 630 quiz questions across 5 age groups and 11 subjects. Every lesson is still a draft.",
            "68 brain puzzles, chess problems, Sudoku, memory and logic games, daily spelling and quick facts with sources.",
            "Hoot, a helper that gives hints in three steps and asks questions instead of giving answers. On this website Hoot uses each lesson's pre-written hints, not an AI model.",
            "A parent area behind the PIN: each child's progress, Hoot chats to read, daily time limits, locks on sensitive topics (religion, body, politics), and data export or deletion.",
            "27 hand-picked free websites, such as Khan Academy, PhET and Scratch.",
          ]}
        />
      </Card>

      <Card>
        <H2>How it was made</H2>
        <P>
          Phaneendra Gavara designed and built it in November 2026 with Claude Code, an AI coding assistant. The research, the plan of 262
          learning outcomes, the code and the first drafts of the lessons were all written with AI help, then checked by automated tests.
        </P>
        <List
          items={[
            "App: one Expo (React Native) codebase for the website, Android and iPhone.",
            "API: Node.js with Hono. SQLite on a computer, Postgres (Neon) when hosted.",
            "Hosting: the website and API run together on Vercel.",
            "Content: lessons, quizzes and facts are JSON files in the repository, each with its sources.",
            "Checks: API tests on SQLite and Postgres, type checks, lint and 92 safety tests for Hoot run on GitHub on every change.",
          ]}
        />
      </Card>

      <Card>
        <H2>What isn't finished</H2>
        <List
          items={[
            "No lesson has been approved by a human reviewer yet. Health and sensitive topics need a specialist.",
            "The privacy notice and terms are drafts that a lawyer has not reviewed.",
            "The parent sign-up and consent steps still need a review against children's privacy laws such as COPPA.",
            "The helpline list Hoot points to still needs checking.",
          ]}
        />
      </Card>

      <Card>
        <H2>Use at your own risk</H2>
        <P>
          The preview is provided free and "as is", with no promise that it is accurate, safe, secure or always available. Check lessons
          yourself before relying on them. Use sample details only. You can delete your account and everything in it at any time from the
          parent area.
        </P>
      </Card>

      <Card>
        <H2>Open source</H2>
        <P>
          The code is under the Apache License 2.0 and the lessons are under Creative Commons Attribution-ShareAlike 4.0. You're welcome to fork it,
          change it and run your own copy, with your own AI model or none.
        </P>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 16 }}>
          <Out href={REPO}>The code on GitHub</Out>
          <Out href={`${REPO}/blob/main/docs/guide/README.md`}>How it works</Out>
          <Out href={`${REPO}/blob/main/docs/NEEDS_APPROVAL.md`}>What needs review</Out>
          <Out href={`${REPO}/blob/main/docs/SECURITY.md`}>Security notes</Out>
        </View>
      </Card>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 16 }}>
        <Text accessibilityRole="link" onPress={() => router.push("/privacy")} style={linkStyle}>Privacy notice</Text>
        <Text accessibilityRole="link" onPress={() => router.push("/terms")} style={linkStyle}>Terms</Text>
        <Text accessibilityRole="link" onPress={() => router.push("/licences")} style={linkStyle}>Open source licences</Text>
      </View>
      <Button title="Back" kind="ghost" onPress={() => (router.canGoBack() ? router.back() : router.replace("/welcome"))} />
    </Screen>
  );
}
