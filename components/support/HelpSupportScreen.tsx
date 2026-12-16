import { useAppTheme } from "@/components/common/AppTheme";
import { StyleSheet } from "@/constant/typography";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Screen =
  | "home"
  | "faq"
  | "chat"
  | "new-ticket"
  | "ticket-success"
  | "report"
  | "report-success"
  | "contact"
  | "ticket";

type TicketStatus = "In progress" | "Awaiting your reply" | "Resolved";

type Ticket = {
  id: string;
  title: string;
  status: TicketStatus;
  category: string;
  raised: string;
  updated: string;
  order: string;
  description: string;
};

const initialTickets: Ticket[] = [
  {
    id: "TKT-20261203-0084",
    title: "Gift not received by recipient",
    status: "In progress",
    category: "Orders & delivery",
    raised: "03 Dec 2026",
    updated: "Support replied · 03 Dec",
    order: "EG-20261128-0131 · Reef Fashion",
    description:
      "I sent a FJ$ 75 Reef Fashion gift card to Ana Koroi on 28 Nov. The app says it was delivered, but she hasn't received any SMS or email.",
  },
  {
    id: "TKT-20261201-0079",
    title: "Reward points missing from order",
    status: "Resolved",
    category: "Rewards & points",
    raised: "01 Dec 2026",
    updated: "Closed · 02 Dec",
    order: "EG-20261130-0142 · Island Café",
    description:
      "I didn't get reward points for my Island Café order. Please check the points activity for this purchase.",
  },
  {
    id: "TKT-20261127-0067",
    title: "Card balance not updated after use",
    status: "Awaiting your reply",
    category: "Gift cards & balance",
    raised: "27 Nov 2026",
    updated: "Support needs your reply",
    order: "Island Café card ·•••• 8812",
    description:
      "The receipt shows my gift card payment was approved, but the app still shows the original balance.",
  },
];

const faqCategories = ["All", "Orders", "Gift cards", "Rewards", "Payments"];
const faqItems = [
  {
    category: "Gift cards",
    question: "How do I send a gift card?",
    answer:
      "Choose Send gift, select a gift card and enter the recipient's details. You can send it now or schedule delivery for a later date.",
  },
  {
    category: "Orders",
    question: "Can I cancel a scheduled gift?",
    answer:
      "Yes. Open My orders, choose the order and tap Cancel order. Scheduled gifts can be cancelled free of charge until the day before delivery. Refunds go back to your original payment method.",
  },
  {
    category: "Payments",
    question: "How long does a refund take?",
    answer:
      "Most refunds appear on your original payment method within 5–10 business days. Your bank may take a little longer to post the refund.",
  },
  {
    category: "Rewards",
    question: "When do my reward points arrive?",
    answer:
      "Points are usually added after your order is completed. You can check the status in Rewards under Points activity.",
  },
  {
    category: "Rewards",
    question: "How do I use my points?",
    answer:
      "Choose Redeem in Rewards to browse available offers, or apply eligible points at checkout.",
  },
  {
    category: "Payments",
    question: "Which payment methods can I use?",
    answer:
      "Available payment methods are shown at checkout. Supported options may vary by merchant.",
  },
];

const ticketCategories = [
  "Order",
  "Payment",
  "Gift card",
  "Rewards",
  "Account",
  "Other",
];
const problemTypes = [
  ["App not working", "Crashes, freezes or screens not loading"],
  ["Payment problem", "Charged twice, payment failed or pending"],
  ["Gift card problem", "Card not accepted or wrong balance"],
  ["Something else", "Anything not listed above"],
];

export default function HelpSupportScreen() {
  const { colors, mode } = useAppTheme();
  const [screen, setScreen] = useState<Screen>("home");
  const [tickets, setTickets] = useState(initialTickets);
  const [activeTicket, setActiveTicket] = useState<Ticket>(initialTickets[0]);
  const [search, setSearch] = useState("");
  const [faqCategory, setFaqCategory] = useState("All");
  const [openFaq, setOpenFaq] = useState("Can I cancel a scheduled gift?");
  const [usefulFaq, setUsefulFaq] = useState<string | null>(null);
  const [ticketCategory, setTicketCategory] = useState("Order");
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketDescription, setTicketDescription] = useState("");
  const [replyMethod, setReplyMethod] = useState("In the app");
  const [reportType, setReportType] = useState("Payment problem");
  const [reportTitle, setReportTitle] = useState("");
  const [reportDescription, setReportDescription] = useState("");
  const [reportLocation, setReportLocation] = useState("Cart & payment");
  const [reportSubmitted, setReportSubmitted] = useState("");
  const [chatText, setChatText] = useState("");
  const [chatMessages, setChatMessages] = useState([
    {
      from: "support",
      text: "Bula Vijay! I'm Salote from eGift Support. How can I help today?",
      time: "09:31",
    },
  ]);
  const [ticketReply, setTicketReply] = useState("");
  const [ticketFeedback, setTicketFeedback] = useState<string | null>(null);
  const [attachmentAdded, setAttachmentAdded] = useState(false);

  const styles = useMemo(() => makeStyles(colors, mode), [colors, mode]);
  const filteredFaqs = faqItems.filter(
    (item) =>
      (faqCategory === "All" || item.category === faqCategory) &&
      `${item.question} ${item.answer}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  const filteredTickets = tickets.filter((ticket) =>
    `${ticket.title} ${ticket.id}`.toLowerCase().includes(search.toLowerCase()),
  );

  function openTicket(ticket: Ticket) {
    setActiveTicket(ticket);
    setScreen("ticket");
  }

  function submitTicket() {
    if (!ticketSubject.trim() || !ticketDescription.trim()) {
      Alert.alert(
        "A little more detail",
        "Add a subject and describe the issue before submitting.",
      );
      return;
    }
    const date = new Date();
    const dateCode = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`;
    const ticket: Ticket = {
      id: `TKT-${dateCode}-${String(tickets.length + 85).padStart(4, "0")}`,
      title: ticketSubject.trim(),
      status: "In progress",
      category: ticketCategory,
      raised: date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      updated: "Submitted just now",
      order: "No order selected",
      description: ticketDescription.trim(),
    };
    setTickets((current) => [ticket, ...current]);
    setActiveTicket(ticket);
    setScreen("ticket-success");
  }

  function submitReport() {
    if (!reportTitle.trim() || !reportDescription.trim()) {
      Alert.alert(
        "A little more detail",
        "Add a short title and describe what happened.",
      );
      return;
    }
    setReportSubmitted(
      `PRB-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, "0")}${String(new Date().getDate()).padStart(2, "0")}-${String(Date.now()).slice(-4)}`,
    );
    setScreen("report-success");
  }

  function sendChatMessage() {
    const message = chatText.trim();
    if (!message) return;
    setChatMessages((current) => [
      ...current,
      {
        from: "you",
        text: message,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);
    setChatText("");
  }

  function sendTicketReply() {
    const message = ticketReply.trim();
    if (!message) return;
    setActiveTicket((current) => ({
      ...current,
      status: "In progress",
      updated: "You replied just now",
    }));
    setTickets((current) =>
      current.map((ticket) =>
        ticket.id === activeTicket.id
          ? {
              ...ticket,
              status: "In progress",
              updated: "You replied just now",
            }
          : ticket,
      ),
    );
    setTicketReply("");
    Alert.alert("Reply sent", "Your message has been added to this ticket.");
  }

  const headerTitle: Record<Screen, string> = {
    home: "Help & Support",
    faq: "FAQs",
    chat: "Live chat",
    "new-ticket": "Raise a ticket",
    "ticket-success": "Ticket submitted",
    report: "Report a problem",
    "report-success": "Thanks for letting us know",
    contact: "Contact us",
    ticket: "Ticket details",
  };
  const headerSubtitle: Partial<Record<Screen, string>> = {
    home: "We usually reply in 2 minutes",
    faq: "Answers to common questions",
    chat: activeTicket ? "Salote · eGift Support" : "eGift Support",
    "new-ticket": "We reply within 24 hours",
    report: "Tell us what went wrong",
    contact: "Choose what works best for you",
    ticket: activeTicket.id,
  };

  const back = () => {
    if (screen === "home") router.back();
    else if (screen === "ticket-success" || screen === "report-success")
      setScreen("home");
    else if (screen === "ticket") setScreen("home");
    else setScreen("home");
  };

  function card(children: React.ReactNode, extraStyle?: object) {
    return <View style={[styles.card, extraStyle]}>{children}</View>;
  }

  function actionButton(
    label: string,
    onPress: () => void,
    secondary = false,
    icon?: React.ComponentProps<typeof Ionicons>["name"],
  ) {
    return (
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={[
          styles.actionButton,
          secondary ? styles.secondaryButton : styles.primaryButton,
        ]}
      >
        {icon ? (
          <Ionicons
            name={icon}
            size={19}
            color={secondary ? colors.text : "#fff"}
          />
        ) : null}
        <Text style={[styles.actionText, secondary && { color: colors.text }]}>
          {label}
        </Text>
      </Pressable>
    );
  }

  function renderHome() {
    return (
      <>
        <View style={styles.hero}>
          <View style={styles.heroTop}>
            <Text style={styles.heroTitle}>How can we help, Vijay?</Text>
            <View style={styles.onlinePill}>
              <View style={styles.onlineDot} />
              <Text style={styles.onlineText}>Online</Text>
            </View>
          </View>
          <View style={styles.searchBox}>
            <Ionicons name="search-outline" size={22} color={colors.muted} />
            <TextInput
              accessibilityLabel="Search help articles"
              placeholder="Search help articles"
              placeholderTextColor={colors.muted}
              value={search}
              onChangeText={setSearch}
              style={[styles.searchInput, { color: colors.text }]}
            />
          </View>
        </View>

        <View style={styles.actionGrid}>
          {[
            [
              "chatbubble-ellipses-outline",
              "Live chat",
              "Online · ~2 min wait",
              "#e4f5fb",
              "#0c718c",
              () => setScreen("chat"),
            ],
            [
              "ticket-outline",
              "Raise a ticket",
              "We reply within 24 hrs",
              "#fff0e4",
              "#a53b13",
              () => setScreen("new-ticket"),
            ],
            [
              "help-circle-outline",
              "FAQs",
              "Quick answers, 24/7",
              "#f2eafb",
              "#7045a1",
              () => setScreen("faq"),
            ],
            [
              "call-outline",
              "Contact us",
              "Call, email or visit",
              "#e6f5ea",
              "#277044",
              () => setScreen("contact"),
            ],
          ].map(([icon, title, caption, tint, iconColor, onPress]) => (
            <Pressable
              key={title as string}
              accessibilityRole="button"
              onPress={onPress as () => void}
              style={styles.actionTile}
            >
              <View
                style={[styles.tileIcon, { backgroundColor: tint as string }]}
              >
                <Ionicons
                  name={icon as React.ComponentProps<typeof Ionicons>["name"]}
                  size={25}
                  color={iconColor as string}
                />
              </View>
              <Text style={styles.tileTitle}>{title as string}</Text>
              <Text style={styles.tileCaption}>{caption as string}</Text>
            </Pressable>
          ))}
        </View>

        {card(
          <>
            <View style={styles.sectionHeading}>
              <Text style={styles.sectionTitle}>My tickets</Text>
              <Text style={styles.mutedText}>Newest first</Text>
            </View>
            {filteredTickets.map((ticket, index) => (
              <Pressable
                key={ticket.id}
                accessibilityRole="button"
                onPress={() => openTicket(ticket)}
                style={[styles.ticketCard, index > 0 && styles.ticketSpacing]}
              >
                <View style={styles.ticketTitleRow}>
                  <Text style={styles.ticketTitle}>{ticket.title}</Text>
                  <StatusPill status={ticket.status} styles={styles} />
                </View>
                <View style={styles.ticketMeta}>
                  <View style={styles.metaCell}>
                    <Text style={styles.metaLabel}>TICKET NO.</Text>
                    <Text style={styles.metaValue}>{ticket.id}</Text>
                  </View>
                  <View style={styles.metaCell}>
                    <Text style={styles.metaLabel}>RAISED ON</Text>
                    <Text style={styles.metaValue}>{ticket.raised}</Text>
                  </View>
                </View>
                <View style={styles.ticketBottom}>
                  <Text style={styles.mutedText}>{ticket.updated}</Text>
                  <Text style={styles.linkText}>View ticket ›</Text>
                </View>
              </Pressable>
            ))}
            {filteredTickets.length === 0 ? (
              <Text style={styles.emptyText}>
                No tickets match your search.
              </Text>
            ) : null}
          </>,
        )}

        <View style={styles.warning}>
          <Ionicons name="warning-outline" size={24} color="#b34212" />
          <Text style={styles.warningText}>
            <Text style={{ fontWeight: "800" }}>
              Lost your phone or see a payment you don&apos;t recognise?{" "}
            </Text>
            Call us now on 1500 345 (24/7).
          </Text>
        </View>
      </>
    );
  }

  function renderFaq() {
    return (
      <>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={22} color={colors.muted} />
          <TextInput
            accessibilityLabel="Search frequently asked questions"
            placeholder="Search e.g. refund, points"
            placeholderTextColor={colors.muted}
            value={search}
            onChangeText={setSearch}
            style={[styles.searchInput, { color: colors.text }]}
          />
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
        >
          {faqCategories.map((category) => (
            <Pressable
              key={category}
              accessibilityRole="button"
              onPress={() => setFaqCategory(category)}
              style={[
                styles.chip,
                faqCategory === category && styles.selectedChip,
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  faqCategory === category && styles.selectedChipText,
                ]}
              >
                {category}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
        {card(
          <>
            {filteredFaqs.map((item, index) => {
              const isOpen = openFaq === item.question;
              return (
                <View
                  key={item.question}
                  style={index > 0 && styles.faqDivider}
                >
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ expanded: isOpen }}
                    onPress={() => setOpenFaq(isOpen ? "" : item.question)}
                    style={styles.faqQuestion}
                  >
                    <Text style={styles.faqQuestionText}>{item.question}</Text>
                    <View style={styles.faqToggle}>
                      <Ionicons
                        name={isOpen ? "remove" : "add"}
                        size={19}
                        color={colors.text}
                      />
                    </View>
                  </Pressable>
                  {isOpen ? (
                    <View style={styles.faqAnswerWrap}>
                      <Text style={styles.faqAnswer}>{item.answer}</Text>
                      <View style={styles.feedbackRow}>
                        <Text style={styles.mutedText}>
                          {usefulFaq === item.question
                            ? "Thanks for your feedback!"
                            : "Was this helpful?"}
                        </Text>
                        <View style={styles.feedbackButtons}>
                          {["Yes", "No"].map((vote) => (
                            <Pressable
                              key={vote}
                              accessibilityRole="button"
                              onPress={() => setUsefulFaq(item.question)}
                              style={styles.feedbackButton}
                            >
                              <Text style={styles.feedbackButtonText}>
                                {vote}
                              </Text>
                            </Pressable>
                          ))}
                        </View>
                      </View>
                    </View>
                  ) : null}
                </View>
              );
            })}
            {filteredFaqs.length === 0 ? (
              <Text style={styles.emptyText}>
                No articles found. Try another search.
              </Text>
            ) : null}
          </>,
        )}
        {card(
          <>
            <Text style={styles.sectionTitle}>Still need help?</Text>
            <View style={styles.inlineButtons}>
              {actionButton("Live chat", () => setScreen("chat"))}
              {actionButton(
                "Raise a ticket",
                () => setScreen("new-ticket"),
                true,
              )}
            </View>
          </>,
          styles.stillHelpCard,
        )}
      </>
    );
  }

  function renderChat() {
    return (
      <>
        <View style={styles.connectedBanner}>
          <View style={styles.connectedDot} />
          <Text style={styles.connectedText}>
            Connected · Salote is helping you
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => setScreen("new-ticket")}
          >
            <Text style={styles.linkText}>Create ticket</Text>
          </Pressable>
        </View>
        <View style={styles.datePill}>
          <Text style={styles.datePillText}>
            Today · linked to order EG-20261202-0151
          </Text>
        </View>
        {chatMessages.map((message, index) => (
          <View
            key={`${message.time}-${index}`}
            style={[
              styles.messageRow,
              message.from === "you" && styles.youMessageRow,
            ]}
          >
            {message.from === "support" ? (
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>S</Text>
              </View>
            ) : null}
            <View
              style={[
                styles.messageWrap,
                message.from === "you" && styles.youMessageWrap,
              ]}
            >
              <View
                style={[
                  styles.messageBubble,
                  message.from === "you"
                    ? styles.outgoingBubble
                    : styles.incomingBubble,
                ]}
              >
                <Text
                  style={[
                    styles.messageText,
                    message.from === "you" && styles.outgoingText,
                  ]}
                >
                  {message.text}
                </Text>
              </View>
              <Text
                style={[
                  styles.messageTime,
                  message.from === "you" && styles.timeRight,
                ]}
              >
                {message.time}
              </Text>
            </View>
          </View>
        ))}
        <View style={{ minHeight: 140 }} />
      </>
    );
  }

  function renderNewTicket() {
    return (
      <>
        {card(
          <>
            <Text style={styles.formLabel}>What is it about?</Text>
            <View style={styles.categoryWrap}>
              {ticketCategories.map((category) => (
                <Pressable
                  key={category}
                  accessibilityRole="button"
                  onPress={() => setTicketCategory(category)}
                  style={[
                    styles.chip,
                    ticketCategory === category && styles.selectedChip,
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      ticketCategory === category && styles.selectedChipText,
                    ]}
                  >
                    {category}
                  </Text>
                </Pressable>
              ))}
            </View>
          </>,
        )}
        {card(
          <>
            <Text style={styles.formLabel}>Related order (optional)</Text>
            <Pressable
              accessibilityRole="button"
              onPress={() =>
                Alert.alert(
                  "Related order",
                  "Order selection will be available when your orders are connected.",
                )
              }
              style={styles.selectField}
            >
              <Text style={styles.fieldText}>
                EG-20261202-0151 · Coral Coast Spa
              </Text>
              <Ionicons name="chevron-down" size={20} color={colors.text} />
            </Pressable>
            <Text style={styles.formLabel}>Subject</Text>
            <TextInput
              accessibilityLabel="Ticket subject"
              value={ticketSubject}
              onChangeText={setTicketSubject}
              placeholder="Briefly describe your issue"
              placeholderTextColor={colors.muted}
              style={[styles.textField, { color: colors.text }]}
              maxLength={100}
            />
            <Text style={styles.formLabel}>Describe the issue</Text>
            <TextInput
              accessibilityLabel="Describe the issue"
              value={ticketDescription}
              onChangeText={setTicketDescription}
              placeholder="Tell us what happened and how we can help"
              placeholderTextColor={colors.muted}
              multiline
              textAlignVertical="top"
              maxLength={1000}
              style={[
                styles.textField,
                styles.multilineField,
                { color: colors.text },
              ]}
            />
            <Text style={styles.counter}>
              {ticketDescription.length} / 1000
            </Text>
          </>,
        )}
        {card(
          <>
            <Text style={styles.formLabel}>
              Attachments <Text style={styles.mutedText}>(optional)</Text>
            </Text>
            {attachmentAdded ? (
              <View style={styles.attachmentRow}>
                <Ionicons
                  name="image-outline"
                  size={22}
                  color={colors.accent}
                />
                <Text style={styles.attachmentName}>
                  screenshot.png · Demo attachment
                </Text>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Remove attachment"
                  onPress={() => setAttachmentAdded(false)}
                >
                  <Ionicons name="close" size={20} color="#bd351b" />
                </Pressable>
              </View>
            ) : null}
            <Pressable
              accessibilityRole="button"
              onPress={() => setAttachmentAdded((current) => !current)}
              style={styles.uploadButton}
            >
              <Ionicons name="attach-outline" size={20} color={colors.accent} />
              <Text style={styles.linkText}>
                {attachmentAdded
                  ? "Remove demo attachment"
                  : "Add screenshot or file"}
              </Text>
            </Pressable>
            <Text style={styles.mutedText}>
              JPG, PNG or PDF, up to 5 MB each.
            </Text>
          </>,
        )}
        {card(
          <>
            <Text style={styles.formLabel}>How should we reply?</Text>
            {[
              ["In the app", "We'll notify you here"],
              ["SMS", "+679 998 1234"],
              ["Email", "vijay.n•••@mail.com"],
            ].map(([method, detail]) => (
              <Pressable
                key={method}
                accessibilityRole="radio"
                accessibilityState={{ checked: replyMethod === method }}
                onPress={() => setReplyMethod(method)}
                style={[
                  styles.replyOption,
                  replyMethod === method && styles.replyOptionSelected,
                ]}
              >
                <View
                  style={[
                    styles.radio,
                    replyMethod === method && styles.radioSelected,
                  ]}
                >
                  {replyMethod === method ? (
                    <View style={styles.radioDot} />
                  ) : null}
                </View>
                <View>
                  <Text style={styles.replyMethod}>{method}</Text>
                  <Text style={styles.mutedText}>{detail}</Text>
                </View>
              </Pressable>
            ))}
            <Text style={[styles.mutedText, { marginTop: 10 }]}>
              Registered mobile: +679 998 1234
            </Text>
          </>,
        )}
      </>
    );
  }

  function renderTicketSuccess() {
    return (
      <View style={styles.successContent}>
        <View style={styles.successIcon}>
          <Ionicons name="checkmark" size={38} color="#fff" />
        </View>
        <Text style={styles.successTitle}>Ticket submitted</Text>
        <Text style={styles.successCopy}>
          Thanks Vijay. We&apos;ve received your request and will reply in the
          app within 24 hours.
        </Text>
        <View style={styles.successTag}>
          <Text style={styles.successTagText}>
            {activeTicket.id} · {activeTicket.raised}
          </Text>
        </View>
        {card(
          <>
            <View style={styles.sectionHeading}>
              <Text style={styles.sectionTitle}>Ticket progress</Text>
              <StatusPill status={activeTicket.status} styles={styles} />
            </View>
            {[
              "Submitted",
              "Assigned to Support",
              "In progress",
              "Resolved",
            ].map((step, index) => (
              <View key={step} style={styles.timelineRow}>
                <View
                  style={[
                    styles.timelineDot,
                    index < 2 && styles.timelineDone,
                    index === 2 && styles.timelineActive,
                  ]}
                >
                  {index < 2 ? (
                    <Ionicons name="checkmark" size={15} color="#fff" />
                  ) : null}
                </View>
                <View>
                  <Text style={styles.timelineTitle}>{step}</Text>
                  <Text style={styles.mutedText}>
                    {index === 0
                      ? "Just now · " + activeTicket.order
                      : index === 2
                        ? "We're reviewing your request"
                        : index === 3
                          ? "You'll get a notification"
                          : "Your request is in the support queue"}
                  </Text>
                </View>
              </View>
            ))}
          </>,
        )}
      </View>
    );
  }

  function renderReport() {
    return (
      <>
        {card(
          <>
            <Text style={styles.formLabel}>What kind of problem?</Text>
            {problemTypes.map(([title, detail]) => (
              <Pressable
                key={title}
                accessibilityRole="radio"
                accessibilityState={{ checked: reportType === title }}
                onPress={() => setReportType(title)}
                style={[
                  styles.replyOption,
                  reportType === title && styles.replyOptionSelected,
                ]}
              >
                <View
                  style={[
                    styles.radio,
                    reportType === title && styles.radioSelected,
                  ]}
                >
                  {reportType === title ? (
                    <View style={styles.radioDot} />
                  ) : null}
                </View>
                <View style={styles.optionCopy}>
                  <Text style={styles.replyMethod}>{title}</Text>
                  <Text style={styles.mutedText}>{detail}</Text>
                </View>
              </Pressable>
            ))}
          </>,
        )}
        {card(
          <>
            <Text style={styles.formLabel}>Where did it happen?</Text>
            <Pressable
              accessibilityRole="button"
              onPress={() =>
                setReportLocation((current) =>
                  current === "Cart & payment"
                    ? "Gift cards"
                    : current === "Gift cards"
                      ? "Rewards"
                      : "Cart & payment",
                )
              }
              style={styles.selectField}
            >
              <Text style={styles.fieldText}>{reportLocation}</Text>
              <Ionicons name="chevron-down" size={20} color={colors.text} />
            </Pressable>
            <Text style={styles.formLabel}>Short title</Text>
            <TextInput
              accessibilityLabel="Short title"
              value={reportTitle}
              onChangeText={setReportTitle}
              placeholder="Summarise the problem"
              placeholderTextColor={colors.muted}
              style={[styles.textField, { color: colors.text }]}
              maxLength={100}
            />
            <Text style={styles.formLabel}>What happened?</Text>
            <TextInput
              accessibilityLabel="What happened"
              value={reportDescription}
              onChangeText={setReportDescription}
              placeholder="Tell us what happened"
              placeholderTextColor={colors.muted}
              multiline
              textAlignVertical="top"
              style={[
                styles.textField,
                styles.multilineField,
                { color: colors.text },
              ]}
              maxLength={1000}
            />
            <Pressable
              accessibilityRole="button"
              onPress={() =>
                Alert.alert(
                  "Screenshots",
                  "Image uploads will be available when support services are connected.",
                )
              }
              style={styles.uploadButton}
            >
              <Ionicons name="attach-outline" size={20} color={colors.accent} />
              <Text style={styles.linkText}>Add a screenshot</Text>
            </Pressable>
          </>,
        )}
        {card(
          <>
            <View style={styles.sectionHeading}>
              <Text style={styles.sectionTitle}>Device details</Text>
              <Text style={styles.devicePill}>Added automatically</Text>
            </View>
            <Text style={styles.mutedText}>
              eGift · App version · device information
            </Text>
          </>,
        )}
      </>
    );
  }

  function renderReportSuccess() {
    return (
      <View style={styles.successContent}>
        <View style={styles.successIcon}>
          <Ionicons name="checkmark" size={38} color="#fff" />
        </View>
        <Text style={styles.successTitle}>Thanks for letting us know</Text>
        <Text style={styles.successCopy}>
          Our team will look into it. If a payment is involved, we&apos;ll check
          it and reply within 24 hours.
        </Text>
        <View style={styles.successTag}>
          <Text style={styles.successTagText}>Report {reportSubmitted}</Text>
        </View>
        <View style={styles.infoBanner}>
          <Ionicons
            name="information-circle-outline"
            size={22}
            color={colors.accent}
          />
          <Text style={styles.infoText}>
            We added your device details to help us fix it faster. You&apos;ll
            see updates under{" "}
            <Text style={{ fontWeight: "800" }}>My tickets</Text> in Help &
            Support.
          </Text>
        </View>
      </View>
    );
  }

  function renderContact() {
    return (
      <>
        <View style={styles.openBanner}>
          <View style={styles.connectedDot} />
          <Text style={styles.connectedText}>
            Open now · until 8:00 PM today
          </Text>
        </View>
        {card(
          <>
            <Pressable
              accessibilityRole="button"
              onPress={() =>
                Alert.alert(
                  "Call support",
                  "Call 1500 345 from any Fiji number.",
                )
              }
              style={styles.contactRow}
            >
              <View style={[styles.tileIcon, { backgroundColor: "#e6f5ea" }]}>
                <Ionicons name="call-outline" size={24} color="#277044" />
              </View>
              <View style={styles.contactCopy}>
                <Text style={styles.sectionTitle}>Call us</Text>
                <Text style={styles.mutedText}>
                  1500 345 · free from any Fiji number
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={21} color={colors.muted} />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() =>
                Alert.alert(
                  "Email support",
                  "Write to support@egift.com.fj. We usually reply within 24 hours.",
                )
              }
              style={[styles.contactRow, styles.faqDivider]}
            >
              <View style={[styles.tileIcon, { backgroundColor: "#e4f5fb" }]}>
                <Ionicons name="mail-outline" size={24} color="#0c718c" />
              </View>
              <View style={styles.contactCopy}>
                <Text style={styles.sectionTitle}>Email us</Text>
                <Text style={styles.mutedText}>
                  support@egift.com.fj · reply in 24 hrs
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={21} color={colors.muted} />
            </Pressable>
          </>,
        )}
        {card(
          <>
            <Text style={styles.sectionTitle}>Support hours</Text>
            {[
              ["Monday – Friday", "8:00 AM – 8:00 PM"],
              ["Saturday", "9:00 AM – 5:00 PM"],
              ["Sunday & public holidays", "10:00 AM – 4:00 PM"],
            ].map(([day, hours]) => (
              <View key={day} style={styles.hoursRow}>
                <Text style={styles.mutedText}>{day}</Text>
                <Text style={styles.hoursText}>{hours}</Text>
              </View>
            ))}
          </>,
        )}
        <Text style={styles.contactFootnote}>
          Contact details updated 01 Dec 2026
        </Text>
      </>
    );
  }

  function renderTicket() {
    return (
      <>
        {card(
          <>
            <View style={styles.ticketTitleRow}>
              <Text style={styles.detailTitle}>{activeTicket.title}</Text>
              <StatusPill status={activeTicket.status} styles={styles} />
            </View>
            <View style={styles.detailGrid}>
              <Detail
                label="TICKET NUMBER"
                value={activeTicket.id}
                styles={styles}
              />
              <Detail
                label="RAISED ON"
                value={`${activeTicket.raised}, 10:12 AM`}
                styles={styles}
              />
              <Detail
                label="CATEGORY"
                value={activeTicket.category}
                styles={styles}
              />
              <Detail
                label="REPLIES BY"
                value={`In-app & ${replyMethod}`}
                styles={styles}
              />
            </View>
            <Detail
              label="RELATED TO"
              value={activeTicket.order}
              styles={styles}
            />
            <View style={styles.progressSteps}>
              {["Submitted", "In review", "Resolved"].map((step, index) => (
                <View key={step} style={styles.progressStep}>
                  <View
                    style={[
                      styles.progressBar,
                      (activeTicket.status === "Resolved" || index < 2) &&
                        styles.progressComplete,
                      activeTicket.status === "Awaiting your reply" &&
                        index === 1 &&
                        styles.progressWaiting,
                    ]}
                  />
                  <Text style={styles.progressLabel}>{step}</Text>
                </View>
              ))}
            </View>
            <View
              style={[
                styles.statusNote,
                activeTicket.status === "Resolved"
                  ? styles.resolvedNote
                  : activeTicket.status === "Awaiting your reply"
                    ? styles.waitingNote
                    : styles.infoNote,
              ]}
            >
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 5 }}
              >
                <View style={styles.connectedDot} />
                <Text style={styles.noteText}>
                  {activeTicket.status === "Resolved"
                    ? "This ticket was resolved on 02 Dec 2026."
                    : activeTicket.status === "Awaiting your reply"
                      ? "Support has asked you a question. Reply below so we can keep going."
                      : "Our team is working on this. We'll notify you as soon as there's an update."}
                </Text>
              </View>
            </View>
          </>,
        )}
        {card(
          <>
            <View style={styles.sectionHeading}>
              <Text style={styles.sectionTitle}>Your request</Text>
              <Text style={styles.mutedText}>
                Sent {activeTicket.raised}, 10:12 AM
              </Text>
            </View>
            <Text style={styles.detailBody}>{activeTicket.description}</Text>
            <Text style={[styles.metaLabel, { marginTop: 16 }]}>
              ATTACHMENTS (1)
            </Text>
            <View style={styles.attachmentPreview}>
              <Ionicons name="image-outline" size={28} color={colors.accent} />
              <Text style={styles.mutedText}>Order details.png</Text>
            </View>
          </>,
        )}
        <Text style={styles.conversationTitle}>Conversation</Text>
        <View style={styles.datePill}>
          <Text style={styles.datePillText}>
            Ticket received and assigned to Support · {activeTicket.raised}
          </Text>
        </View>
        <View style={styles.messageRow}>
          <View style={[styles.avatar, { backgroundColor: "#25754b" }]}>
            <Text style={styles.avatarText}>S</Text>
          </View>
          <View style={styles.messageWrap}>
            <Text style={styles.agentName}>Salote · eGift Support</Text>
            <View style={[styles.messageBubble, styles.incomingBubble]}>
              <Text style={styles.messageText}>
                Bula Vijay, thanks for reaching out. We&apos;re looking into
                this and will update you here as soon as we can.
              </Text>
            </View>
            <Text style={styles.messageTime}>Today, 11:40 AM</Text>
          </View>
        </View>
        {activeTicket.status === "Resolved"
          ? card(
              <>
                <Text style={styles.sectionTitle}>Was your issue solved?</Text>
                <View style={styles.inlineButtons}>
                  {["Yes, thanks", "Not really"].map((answer) => (
                    <Pressable
                      key={answer}
                      accessibilityRole="button"
                      onPress={() => setTicketFeedback(answer)}
                      style={[
                        styles.feedbackButton,
                        ticketFeedback === answer && styles.feedbackSelected,
                      ]}
                    >
                      <Text style={styles.feedbackButtonText}>{answer}</Text>
                    </Pressable>
                  ))}
                </View>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    const reopened = {
                      ...activeTicket,
                      status: "In progress" as const,
                      updated: "Reopened just now",
                    };
                    setActiveTicket(reopened);
                    setTickets((current) =>
                      current.map((ticket) =>
                        ticket.id === reopened.id ? reopened : ticket,
                      ),
                    );
                  }}
                >
                  <Text style={[styles.linkText, styles.reopenText]}>
                    Still need help? Reopen this ticket
                  </Text>
                </Pressable>
              </>,
            )
          : card(
              <>
                <Text style={styles.sectionTitle}>Reply to support</Text>
                <TextInput
                  accessibilityLabel="Reply to support"
                  value={ticketReply}
                  onChangeText={setTicketReply}
                  placeholder="Type your message..."
                  placeholderTextColor={colors.muted}
                  multiline
                  textAlignVertical="top"
                  style={[
                    styles.textField,
                    styles.replyField,
                    { color: colors.text },
                  ]}
                />
                <View style={styles.inlineButtons}>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() =>
                      Alert.alert(
                        "Photos",
                        "Image uploads will be available when support services are connected.",
                      )
                    }
                    style={[styles.actionButton, styles.secondaryButton]}
                  >
                    <Ionicons
                      name="attach-outline"
                      size={18}
                      color={colors.text}
                    />
                    <Text style={[styles.actionText, { color: colors.text }]}>
                      Add photo
                    </Text>
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    onPress={sendTicketReply}
                    style={[styles.actionButton, styles.primaryButton]}
                  >
                    <Text style={styles.actionText}>Send</Text>
                  </Pressable>
                </View>
              </>,
            )}
      </>
    );
  }

  const content = {
    home: renderHome,
    faq: renderFaq,
    chat: renderChat,
    "new-ticket": renderNewTicket,
    "ticket-success": renderTicketSuccess,
    report: renderReport,
    "report-success": renderReportSuccess,
    contact: renderContact,
    ticket: renderTicket,
  }[screen]();

  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: colors.secondary }]}
      edges={["top", "left", "right"]}
    >
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={back}
            style={styles.headerButton}
          >
            <Ionicons name="arrow-back" size={23} color={colors.text} />
          </Pressable>
          <View style={styles.headerCopy}>
            <Text style={styles.headerTitle}>{headerTitle[screen]}</Text>
            {headerSubtitle[screen] ? (
              <Text style={styles.headerSubtitle}>
                {headerSubtitle[screen]}
              </Text>
            ) : null}
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go to home"
            onPress={() => router.navigate("/")}
            style={styles.headerButton}
          >
            <Ionicons name="home-outline" size={23} color={colors.text} />
          </Pressable>
        </View>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          {content}
        </ScrollView>
        {screen === "chat" ? (
          <View style={styles.chatFooter}>
            <View style={styles.chatInputWrap}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Attach file"
                onPress={() =>
                  Alert.alert(
                    "Attachments",
                    "File uploads will be available when support services are connected.",
                  )
                }
              >
                <Ionicons
                  name="attach-outline"
                  size={23}
                  color={colors.muted}
                />
              </Pressable>
              <TextInput
                accessibilityLabel="Type a message"
                value={chatText}
                onChangeText={setChatText}
                placeholder="Type a message"
                placeholderTextColor={colors.muted}
                style={[styles.chatInput, { color: colors.text }]}
                onSubmitEditing={sendChatMessage}
                returnKeyType="send"
              />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Send message"
                onPress={sendChatMessage}
                style={styles.sendButton}
              >
                <Ionicons name="send-outline" size={22} color="#fff" />
              </Pressable>
            </View>
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                setChatMessages([
                  {
                    from: "support",
                    text: "Bula Vijay! I'm Salote from eGift Support. How can I help today?",
                    time: "09:31",
                  },
                ]);
                setScreen("home");
              }}
            >
              <Text style={styles.endChat}>End chat</Text>
            </Pressable>
          </View>
        ) : null}
        {screen === "new-ticket" ? (
          <View style={styles.footer}>
            {actionButton("Submit ticket", submitTicket)}
          </View>
        ) : null}
        {screen === "report" ? (
          <View style={styles.footer}>
            {actionButton("Send report", submitReport)}
          </View>
        ) : null}
        {screen === "ticket-success" ? (
          <View style={styles.footer}>
            {actionButton(
              "Chat about this ticket",
              () => setScreen("chat"),
              false,
              "chatbubble-ellipses-outline",
            )}
            {actionButton(
              "Back to Help & Support",
              () => setScreen("home"),
              true,
            )}
          </View>
        ) : null}
        {screen === "report-success" ? (
          <View style={styles.footer}>
            {actionButton("Back to Help & Support", () => setScreen("home"))}
            {actionButton("Go to Home", () => router.navigate("/"), true)}
          </View>
        ) : null}
        {screen === "ticket" ? (
          <View style={styles.footer}>
            {actionButton(
              "Back to Help & Support",
              () => setScreen("home"),
              true,
            )}
          </View>
        ) : null}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function StatusPill({
  status,
  styles,
}: {
  status: TicketStatus;
  styles: ReturnType<typeof makeStyles>;
}) {
  const style =
    status === "Resolved"
      ? styles.statusResolved
      : status === "Awaiting your reply"
        ? styles.statusWaiting
        : styles.statusProgress;
  return (
    <View style={[styles.statusPill, style]}>
      <Text
        style={[
          styles.statusText,
          status === "Resolved"
            ? styles.statusResolvedText
            : status === "Awaiting your reply"
              ? styles.statusWaitingText
              : styles.statusProgressText,
        ]}
      >
        {status}
      </Text>
    </View>
  );
}

function Detail({
  label,
  value,
  styles,
}: {
  label: string;
  value: string;
  styles: ReturnType<typeof makeStyles>;
}) {
  return (
    <View style={styles.detailCell}>
      <Text style={styles.metaLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

function makeStyles(
  colors: ReturnType<typeof useAppTheme>["colors"],
  mode: "light" | "dark",
) {
  const dark = mode === "dark";
  return StyleSheet.create({
    flex: { flex: 1 },
    screen: { flex: 1 },
    content: { paddingHorizontal: 18, paddingBottom: 24 },
    header: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      paddingHorizontal: 18,
      paddingVertical: 10,
    },
    headerButton: {
      width: 48,
      height: 48,
      borderRadius: 16,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: "center",
      justifyContent: "center",
    },
    headerCopy: { flex: 1 },
    headerTitle: { color: colors.text, fontSize: 22, fontWeight: "800" },
    headerSubtitle: { color: colors.muted, fontSize: 13, marginTop: 2 },
    hero: {
      borderRadius: 24,
      padding: 20,
      backgroundColor: "#0d3a53",
      marginBottom: 16,
    },
    heroTop: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 8,
      marginBottom: 17,
    },
    heroTitle: {
      color: "#fff",
      fontSize: 18,
      fontWeight: "700",
      flexShrink: 1,
    },
    onlinePill: {
      backgroundColor: "#ffffff22",
      borderRadius: 20,
      paddingHorizontal: 10,
      paddingVertical: 7,
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
    },
    onlineDot: {
      backgroundColor: "#49d78b",
      width: 9,
      height: 9,
      borderRadius: 5,
    },
    onlineText: { color: "#fff", fontSize: 12, fontWeight: "700" },
    searchBox: {
      minHeight: 54,
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      paddingHorizontal: 14,
      borderRadius: 15,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: 14,
    },
    searchInput: { flex: 1, fontSize: 15, paddingVertical: 11 },
    actionGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
      rowGap: 12,
      marginBottom: 15,
    },
    actionTile: {
      width: "48.5%",
      minHeight: 146,
      padding: 15,
      borderRadius: 22,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      justifyContent: "center",
    },
    tileIcon: {
      width: 48,
      height: 48,
      borderRadius: 17,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 12,
    },
    tileTitle: { color: colors.text, fontSize: 16, fontWeight: "800" },
    tileCaption: { color: colors.muted, fontSize: 12, marginTop: 3 },
    card: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 22,
      padding: 16,
      marginBottom: 14,
    },
    sectionHeading: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 8,
      marginBottom: 12,
    },
    sectionTitle: {
      color: colors.text,
      fontSize: 18,
      fontWeight: "800",
      flexShrink: 1,
    },
    mutedText: { color: colors.muted, fontSize: 12 },
    ticketCard: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 18,
      padding: 13,
      backgroundColor: dark ? colors.secondary : "#fff",
    },
    ticketSpacing: { marginTop: 12 },
    ticketTitleRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      justifyContent: "space-between",
      gap: 8,
    },
    ticketTitle: {
      color: colors.text,
      fontSize: 13,
      fontWeight: "800",
      flex: 1,
    },
    statusPill: {
      borderRadius: 18,
      paddingHorizontal: 10,
      paddingVertical: 5,
      maxWidth: "55%",
    },
    statusText: { fontSize: 11, fontWeight: "800" },
    statusProgress: { backgroundColor: "#dff3fa" },
    statusProgressText: { color: "#12627d" },
    statusWaiting: { backgroundColor: "#fff0e4" },
    statusWaitingText: { color: "#9b3d13" },
    statusResolved: { backgroundColor: "#e9f6ee" },
    statusResolvedText: { color: "#246541" },
    ticketMeta: {
      flexDirection: "row",
      gap: 10,
      marginTop: 12,
      padding: 11,
      borderRadius: 15,
      backgroundColor: dark ? colors.surface : "#f3f7f9",
    },
    metaCell: { flex: 1 },
    metaLabel: {
      color: colors.muted,
      fontSize: 10,
      fontWeight: "700",
      letterSpacing: 0.4,
    },
    metaValue: {
      color: colors.text,
      fontSize: 11,
      fontWeight: "800",
      marginTop: 3,
    },
    ticketBottom: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 8,
      marginTop: 12,
    },
    linkText: { color: colors.accent, fontSize: 14, fontWeight: "800" },
    emptyText: { color: colors.muted, fontSize: 14, paddingVertical: 10 },
    warning: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: 12,
      padding: 16,
      borderRadius: 18,
      backgroundColor: dark ? "#442b21" : "#fff1e5",
      borderWidth: 1,
      borderColor: "#f1c8a9",
      marginBottom: 10,
    },
    warningText: {
      flex: 1,
      color: dark ? "#f5d6c1" : "#79401f",
      fontSize: 14,
      lineHeight: 21,
    },
    chips: { gap: 8, paddingVertical: 4, paddingBottom: 14 },
    chip: {
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 24,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    selectedChip: { backgroundColor: "#0d3a53", borderColor: "#0d3a53" },
    chipText: { color: colors.text, fontSize: 13, fontWeight: "700" },
    selectedChipText: { color: "#fff" },
    faqQuestion: {
      minHeight: 54,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12,
    },
    faqQuestionText: {
      flex: 1,
      color: colors.text,
      fontSize: 15,
      fontWeight: "700",
    },
    faqToggle: {
      width: 34,
      height: 34,
      borderRadius: 17,
      backgroundColor: dark ? colors.secondary : "#eff4f6",
      alignItems: "center",
      justifyContent: "center",
    },
    faqDivider: {
      borderTopWidth: 1,
      borderTopColor: colors.border,
      marginTop: 10,
      paddingTop: 10,
    },
    faqAnswerWrap: { paddingTop: 2, paddingBottom: 8 },
    faqAnswer: { color: colors.muted, fontSize: 15, lineHeight: 23 },
    feedbackRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 8,
      marginTop: 16,
    },
    feedbackButtons: { flexDirection: "row", gap: 8 },
    feedbackButton: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 22,
      paddingHorizontal: 16,
      paddingVertical: 9,
      backgroundColor: colors.surface,
    },
    feedbackButtonText: { color: colors.text, fontSize: 13, fontWeight: "700" },
    feedbackSelected: { backgroundColor: "#e9f6ee", borderColor: "#b9e2c8" },
    stillHelpCard: { marginTop: 0 },
    inlineButtons: { flexDirection: "row", gap: 10, marginTop: 12 },
    actionButton: {
      flex: 1,
      minHeight: 52,
      borderRadius: 16,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      paddingHorizontal: 12,
    },
    primaryButton: { backgroundColor: "#c94412" },
    secondaryButton: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    actionText: {
      color: "#fff",
      fontSize: 14,
      fontWeight: "800",
      textAlign: "center",
    },
    connectedBanner: {
      backgroundColor: dark ? "#1e493b" : "#e9f6ee",
      borderColor: "#b9e2c8",
      borderWidth: 1,
      borderRadius: 18,
      minHeight: 64,
      padding: 13,
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      marginBottom: 16,
    },
    connectedDot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: "#20824f",
    },
    connectedText: {
      color: dark ? "#d5eddf" : "#205c3a",
      fontSize: 14,
      fontWeight: "700",
      flex: 1,
    },
    datePill: {
      alignSelf: "center",
      backgroundColor: dark ? colors.surface : "#e9f0f3",
      borderRadius: 20,
      paddingHorizontal: 14,
      paddingVertical: 8,
      marginVertical: 10,
    },
    datePillText: {
      color: colors.muted,
      fontSize: 12,
      fontWeight: "700",
      textAlign: "center",
    },
    messageRow: {
      flexDirection: "row",
      alignItems: "flex-end",
      gap: 8,
      marginVertical: 9,
    },
    youMessageRow: { justifyContent: "flex-end" },
    avatar: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: "#0e7893",
      alignItems: "center",
      justifyContent: "center",
    },
    avatarText: { color: "#fff", fontWeight: "800", fontSize: 16 },
    messageWrap: { maxWidth: "86%", flexShrink: 1 },
    youMessageWrap: { alignItems: "flex-end" },
    messageBubble: { padding: 14, borderRadius: 20 },
    incomingBubble: {
      backgroundColor: colors.surface,
      borderBottomLeftRadius: 6,
      borderWidth: 1,
      borderColor: colors.border,
    },
    outgoingBubble: { backgroundColor: "#0d3a53", borderBottomRightRadius: 6 },
    messageText: { color: colors.text, fontSize: 15, lineHeight: 22 },
    outgoingText: { color: "#fff" },
    messageTime: { color: colors.muted, fontSize: 11, marginTop: 4 },
    timeRight: { textAlign: "right" },
    chatFooter: {
      paddingHorizontal: 16,
      paddingTop: 10,
      paddingBottom: 6,
      backgroundColor: colors.secondary,
    },
    chatInputWrap: {
      minHeight: 58,
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      borderRadius: 18,
      paddingHorizontal: 12,
    },
    chatInput: { flex: 1, fontSize: 15, paddingVertical: 10 },
    sendButton: {
      width: 44,
      height: 44,
      borderRadius: 14,
      backgroundColor: "#c94412",
      alignItems: "center",
      justifyContent: "center",
    },
    endChat: {
      color: "#bb3223",
      fontSize: 15,
      fontWeight: "800",
      textAlign: "center",
      paddingVertical: 12,
    },
    formLabel: {
      color: colors.text,
      fontSize: 15,
      fontWeight: "800",
      marginBottom: 10,
    },
    categoryWrap: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
    selectField: {
      minHeight: 54,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: dark ? colors.secondary : "#f4f8fa",
      paddingHorizontal: 14,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 20,
    },
    fieldText: { color: colors.text, fontSize: 14, flex: 1 },
    textField: {
      minHeight: 54,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: dark ? colors.secondary : "#f4f8fa",
      paddingHorizontal: 14,
      fontSize: 15,
      marginBottom: 20,
    },
    multilineField: { height: 135, paddingTop: 14 },
    counter: {
      textAlign: "right",
      color: colors.muted,
      fontSize: 12,
      marginTop: -14,
      marginBottom: 2,
    },
    attachmentRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      padding: 13,
      borderRadius: 14,
      backgroundColor: dark ? colors.secondary : "#f3f7f9",
      marginBottom: 10,
    },
    attachmentName: {
      flex: 1,
      color: colors.text,
      fontSize: 13,
      fontWeight: "700",
    },
    uploadButton: {
      minHeight: 54,
      borderRadius: 15,
      borderWidth: 1,
      borderStyle: "dashed",
      borderColor: colors.accent,
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "row",
      gap: 8,
      marginVertical: 10,
    },
    replyOption: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      minHeight: 68,
      padding: 12,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 16,
      marginTop: 8,
    },
    replyOptionSelected: {
      borderWidth: 2,
      borderColor: "#0d3a53",
      backgroundColor: dark ? colors.secondary : "#f0f7fa",
    },
    optionCopy: { flex: 1 },
    radio: {
      width: 23,
      height: 23,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: colors.muted,
      alignItems: "center",
      justifyContent: "center",
    },
    radioSelected: { borderColor: "#0d3a53" },
    radioDot: {
      width: 11,
      height: 11,
      borderRadius: 6,
      backgroundColor: "#0d3a53",
    },
    replyMethod: { color: colors.text, fontSize: 15, fontWeight: "800" },
    footer: {
      paddingHorizontal: 18,
      paddingTop: 10,
      paddingBottom: 10,
      gap: 8,
      backgroundColor: colors.secondary,
    },
    successContent: { alignItems: "center", paddingTop: 22 },
    successIcon: {
      width: 96,
      height: 96,
      borderRadius: 48,
      backgroundColor: "#20824f",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 18,
    },
    successTitle: {
      color: colors.text,
      fontSize: 26,
      fontWeight: "800",
      textAlign: "center",
    },
    successCopy: {
      color: colors.muted,
      fontSize: 15,
      lineHeight: 22,
      textAlign: "center",
      marginTop: 8,
      marginBottom: 14,
    },
    successTag: {
      backgroundColor: dark ? colors.surface : "#eef3f5",
      borderRadius: 20,
      paddingHorizontal: 14,
      paddingVertical: 9,
      marginBottom: 15,
    },
    successTagText: { color: colors.text, fontSize: 13, fontWeight: "700" },
    timelineRow: {
      flexDirection: "row",
      gap: 13,
      minHeight: 65,
      alignItems: "flex-start",
    },
    timelineDot: {
      width: 30,
      height: 30,
      borderRadius: 15,
      borderWidth: 2,
      borderColor: colors.border,
      alignItems: "center",
      justifyContent: "center",
    },
    timelineDone: { backgroundColor: "#20824f", borderColor: "#20824f" },
    timelineActive: { backgroundColor: "#0d3a53", borderColor: "#0d3a53" },
    timelineTitle: { color: colors.text, fontSize: 15, fontWeight: "800" },
    infoBanner: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: 10,
      backgroundColor: dark ? colors.surface : "#eff8fb",
      borderColor: colors.border,
      borderWidth: 1,
      padding: 16,
      borderRadius: 18,
      marginTop: 10,
      alignSelf: "stretch",
    },
    infoText: { color: colors.text, fontSize: 14, lineHeight: 21, flex: 1 },
    openBanner: {
      minHeight: 54,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: "#b9e2c8",
      backgroundColor: dark ? "#1e493b" : "#e9f6ee",
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      paddingHorizontal: 14,
      marginBottom: 14,
    },
    contactRow: {
      minHeight: 82,
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },
    contactCopy: { flex: 1, gap: 4 },
    hoursRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 8,
      marginTop: 13,
    },
    hoursText: {
      color: colors.text,
      fontSize: 13,
      fontWeight: "800",
      textAlign: "right",
    },
    contactFootnote: {
      color: colors.muted,
      fontSize: 12,
      textAlign: "center",
      marginBottom: 14,
    },
    detailTitle: {
      color: colors.text,
      fontSize: 21,
      lineHeight: 28,
      fontWeight: "800",
      flex: 1,
    },
    detailGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      marginTop: 16,
      marginBottom: 12,
      rowGap: 15,
    },
    detailCell: { width: "50%", paddingRight: 8, marginBottom: 12 },
    detailValue: {
      color: colors.text,
      fontSize: 12,
      fontWeight: "700",
      marginTop: 4,
    },
    progressSteps: { flexDirection: "row", gap: 8, marginTop: 17 },
    progressStep: { flex: 1, gap: 6 },
    progressBar: {
      height: 7,
      borderRadius: 5,
      backgroundColor: dark ? "#405663" : "#e4ecef",
    },
    progressComplete: { backgroundColor: "#0d3a53" },
    progressWaiting: { backgroundColor: "#d95517" },
    progressLabel: { color: colors.muted, fontSize: 11, fontWeight: "700" },
    statusNote: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: 10,
      padding: 13,
      borderRadius: 16,
      marginTop: 16,
    },
    infoNote: { backgroundColor: dark ? colors.secondary : "#eff8fb" },
    waitingNote: { backgroundColor: dark ? "#442b21" : "#fff1e5" },
    resolvedNote: { backgroundColor: dark ? "#1e493b" : "#e9f6ee" },
    noteText: { color: colors.text, fontSize: 14, lineHeight: 21, flex: 1 },
    detailBody: { color: colors.muted, fontSize: 13, lineHeight: 18 },
    attachmentPreview: {
      width: 150,
      height: 122,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      marginTop: 10,
      backgroundColor: dark ? colors.secondary : "#f4f8fa",
    },
    conversationTitle: {
      color: colors.text,
      fontSize: 20,
      fontWeight: "800",
      marginVertical: 8,
    },
    agentName: {
      color: colors.accent,
      fontSize: 13,
      fontWeight: "800",
      marginBottom: 6,
    },
    devicePill: {
      color: colors.muted,
      backgroundColor: dark ? colors.secondary : "#eef3f5",
      fontSize: 11,
      fontWeight: "700",
      borderRadius: 15,
      paddingHorizontal: 10,
      paddingVertical: 6,
    },
    replyField: { height: 105, paddingTop: 13, marginTop: 12, marginBottom: 0 },
    reopenText: { textAlign: "center", marginTop: 18, paddingVertical: 8 },
  });
}
