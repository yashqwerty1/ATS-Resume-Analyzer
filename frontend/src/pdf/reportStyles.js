import { StyleSheet } from "@react-pdf/renderer";

export const COLORS = {
  primary: "#06B6D4",
  secondary: "#22D3EE",

  success: "#22C55E",
  warning: "#F59E0B",
  danger: "#EF4444",

  background: "#020617",

  card: "#0F172A",

  border: "#1E293B",

  white: "#FFFFFF",

  text: "#E2E8F0",

  muted: "#94A3B8",

  gray: "#64748B",
};

const styles = StyleSheet.create({
  page: {
    backgroundColor: COLORS.background,

    color: COLORS.text,

    paddingTop: 34,

    paddingBottom: 44,

    paddingHorizontal: 34,

    fontSize: 10,

    fontFamily: "Helvetica",
  },

  section: {
    backgroundColor: COLORS.card,

    borderWidth: 1,

    borderColor: COLORS.border,

    borderRadius: 10,

    padding: 18,

    marginBottom: 18,
  },

  title: {
    fontSize: 28,

    color: COLORS.white,

    fontWeight: "bold",
  },

  subtitle: {
    marginTop: 6,

    color: COLORS.muted,

    fontSize: 12,
  },

  sectionTitle: {
    fontSize: 16,

    color: COLORS.primary,

    fontWeight: "bold",

    marginBottom: 14,
  },

  row: {
    flexDirection: "row",

    justifyContent: "space-between",

    gap: 12,
  },

  column: {
    flex: 1,
  },

  statCard: {
    flex: 1,

    backgroundColor: "#111827",

    borderRadius: 10,

    padding: 14,

    borderWidth: 1,

    borderColor: COLORS.border,
  },

  statLabel: {
    fontSize: 10,

    color: COLORS.muted,
  },

  statValue: {
    marginTop: 8,

    fontSize: 20,

    fontWeight: "bold",

    color: COLORS.white,
  },

  divider: {
    marginVertical: 18,

    borderBottomWidth: 1,

    borderBottomColor: COLORS.border,
  },

  paragraph: {
    color: COLORS.text,

    lineHeight: 1.6,

    fontSize: 10,
  },

  badgeSuccess: {
    backgroundColor: "#14532d",

    color: "#86efac",

    paddingHorizontal: 10,

    paddingVertical: 5,

    borderRadius: 20,

    fontSize: 9,
  },

  badgeDanger: {
    backgroundColor: "#4c0519",

    color: "#fca5a5",

    paddingHorizontal: 10,

    paddingVertical: 5,

    borderRadius: 20,

    fontSize: 9,
  },

  footer: {
    position: "absolute",

    left: 34,

    right: 34,

    bottom: 18,

    borderTopWidth: 1,

    borderTopColor: COLORS.border,

    paddingTop: 8,

    flexDirection: "row",

    justifyContent: "space-between",

    fontSize: 9,

    color: COLORS.gray,
  },
});

export default styles;
