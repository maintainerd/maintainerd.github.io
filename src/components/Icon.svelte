<script module>
  // One place for every icon of the site. They are the icons of the Auth console (Lucide).
  import Activity from "@lucide/svelte/icons/activity";
  import Archive from "@lucide/svelte/icons/archive";
  import ArrowRight from "@lucide/svelte/icons/arrow-right";
  import BookOpen from "@lucide/svelte/icons/book-open";
  import Bug from "@lucide/svelte/icons/bug";
  import Building2 from "@lucide/svelte/icons/building-2";
  import CalendarDays from "@lucide/svelte/icons/calendar-days";
  import Check from "@lucide/svelte/icons/check";
  import ChevronDown from "@lucide/svelte/icons/chevron-down";
  import ClipboardList from "@lucide/svelte/icons/clipboard-list";
  import Clock from "@lucide/svelte/icons/clock";
  import CodeXml from "@lucide/svelte/icons/code-xml";
  import Contact from "@lucide/svelte/icons/contact";
  import Container from "@lucide/svelte/icons/container";
  import Copy from "@lucide/svelte/icons/copy";
  import Database from "@lucide/svelte/icons/database";
  import Eye from "@lucide/svelte/icons/eye";
  import FileText from "@lucide/svelte/icons/file-text";
  import Folder from "@lucide/svelte/icons/folder";
  import GitPullRequest from "@lucide/svelte/icons/git-pull-request";
  import Globe from "@lucide/svelte/icons/globe";
  import Handshake from "@lucide/svelte/icons/handshake";
  import Headset from "@lucide/svelte/icons/headset";
  import KeyRound from "@lucide/svelte/icons/key-round";
  import Layers from "@lucide/svelte/icons/layers";
  import Lock from "@lucide/svelte/icons/lock";
  import Mail from "@lucide/svelte/icons/mail";
  import Menu from "@lucide/svelte/icons/menu";
  import MessagesSquare from "@lucide/svelte/icons/messages-square";
  import NotebookPen from "@lucide/svelte/icons/notebook-pen";
  import Package from "@lucide/svelte/icons/package";
  import Plug from "@lucide/svelte/icons/plug";
  import Plus from "@lucide/svelte/icons/plus";
  import Presentation from "@lucide/svelte/icons/presentation";
  import Receipt from "@lucide/svelte/icons/receipt-text";
  import RefreshCw from "@lucide/svelte/icons/refresh-cw";
  import Rocket from "@lucide/svelte/icons/rocket";
  import Route from "@lucide/svelte/icons/route";
  import Search from "@lucide/svelte/icons/search";
  import Send from "@lucide/svelte/icons/send";
  import Server from "@lucide/svelte/icons/server";
  import Sheet from "@lucide/svelte/icons/sheet";
  import Shield from "@lucide/svelte/icons/shield";
  import ShipWheel from "@lucide/svelte/icons/ship-wheel";
  import SquareCheckBig from "@lucide/svelte/icons/square-check-big";
  import Star from "@lucide/svelte/icons/star";
  import Terminal from "@lucide/svelte/icons/terminal";
  import Users from "@lucide/svelte/icons/users";
  import Video from "@lucide/svelte/icons/video";
  import X from "@lucide/svelte/icons/x";
  import Zap from "@lucide/svelte/icons/zap";

  export const icons = {
    activity: Activity, archive: Archive, arrow: ArrowRight, book: BookOpen, bug: Bug, building: Building2,
    calendar: CalendarDays, check: Check, chevron: ChevronDown, forms: ClipboardList, clock: Clock, code: CodeXml,
    contact: Contact, container: Container, copy: Copy, database: Database, eye: Eye, document: FileText,
    folder: Folder, git: GitPullRequest, globe: Globe, customers: Handshake, help: Headset, key: KeyRound,
    layers: Layers, lock: Lock, mail: Mail, menu: Menu, chat: MessagesSquare, notes: NotebookPen, package: Package,
    plug: Plug, plus: Plus, slides: Presentation, receipt: Receipt, refresh: RefreshCw, rocket: Rocket, route: Route,
    search: Search, send: Send, server: Server, sheet: Sheet, shield: Shield, wheel: ShipWheel, tasks: SquareCheckBig,
    star: Star, terminal: Terminal, users: Users, video: Video, close: X, zap: Zap
  };
</script>

<script>
  let { name, size = 24, strokeWidth = 1.75, ...rest } = $props();
  const Shape = $derived(icons[name]);
</script>

<Shape {size} {strokeWidth} aria-hidden="true" focusable="false" {...rest} />
