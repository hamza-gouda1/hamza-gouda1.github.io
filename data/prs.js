// Verified metadata for Hamza Gouda's 22 upstream open-source pull requests.
// All titles, diff stats, file lists, reviewers, and technical details match GitHub API facts.

export const UPSTREAM_PRS = [
  // ── Merged Upstream Code PRs (11) ─────────────────────────────────────────
  {
    id: "gaze-1099",
    shortLabel: "gaze#1099",
    repo: "GunduLabs/gaze",
    num: 1099,
    url: "https://github.com/GunduLabs/gaze/pull/1099",
    title: "perf(gazed): lazy-load unused sessions",
    category: "merged",
    statusBadge: "Merged · @pranavgundu",
    language: "Rust",
    subsystem: "Daemon / ONNX Runtime",
    diffStat: "+133 / -41",
    changedFiles: 10,
    date: "2026-11-29",
    files: [
      "crates/gaze-core/src/config/mod.rs",
      "crates/gaze-vision/src/inference/mod.rs",
      "crates/gaze-vision/src/inference/runtime.rs",
      "crates/gazed/src/daemon/benchmark.rs",
      "crates/gazed/src/daemon/config.rs",
      "crates/gazed/src/daemon/interface.rs",
      "crates/gazed/src/daemon/mod.rs",
      "crates/gazed/src/daemon/verify.rs",
      "crates/gazed/src/main.rs",
      "docs/src/guide/configuration.md"
    ],
    brief:
      "Cut the IR-only face-unlock daemon from 65 threads and 4.56 GiB virtual memory down to 8–10 threads and 261 MiB VSZ by sharing a single bounded ONNX Runtime thread pool and lazy-loading unused RGB and liveness models.",
    problem:
      "On IR-only Linux laptops, gazed spawned separate ONNX Runtime thread pools per session and eagerly loaded three RGB/MiniFASNet models that were never executed—holding 65 threads, 4.56 GiB VSZ, 126 MiB RSS, and 149 MB swap.",
    rootCause:
      "Each ONNX session initialized its own thread pool with unbounded spin-wait threads, while daemon startup constructed RGB detector, recognizer, and liveness sessions unconditionally regardless of whether `[cameras].rgb` was configured.",
    fixSteps: [
      "Switched to a single shared ONNX Runtime `GlobalThreadPoolOptions` (`inter_threads = 1`, `intra_threads = available.clamp(1, 4)`, `spin_control = false`).",
      "Bounded Tokio to `worker_threads = 2` and OpenCV to `set_num_threads(1)`.",
      "Lazy-loaded RGB detector, recognizer, and `minifasnet_v2` liveness sessions only when `[cameras].rgb` is configured, preserving hot-reload support on config change."
    ],
    verification:
      "Merged into GunduLabs/gaze by @pranavgundu (2026-11-29). Measured on ASUS TUF Gaming F16 (i7-14650HX, IR-only config): 65 → 8–10 threads, 4.56 GiB → 261 MiB VSZ, ~47–76 MB cgroup RAM, 0 B swap with unchanged auth behavior.",
    flow: [
      { label: "IR-Only Startup", detail: "Daemon starts on a laptop configured with an IR camera only (`[cameras].rgb` unset)." },
      { label: "Eager Pool Churn", detail: "Previously loaded 3 unused ONNX sessions, each spawning its own thread pool (65 threads, 4.56 GiB VSZ)." },
      { label: "Shared Bounded ORT", detail: "One shared `GlobalThreadPoolOptions` pool plus lazy RGB/liveness session creation on demand." },
      { label: "261 MiB VSZ", detail: "Settles at 8–10 threads, ~47–76 MB cgroup RAM, and 0 B swap while keeping RGB hot-reload intact." }
    ]
  },
  {
    id: "gaze-1100",
    shortLabel: "gaze#1100",
    repo: "GunduLabs/gaze",
    num: 1100,
    url: "https://github.com/GunduLabs/gaze/pull/1100",
    title: "perf(vision): skip BGR2RGB on monochrome IR and reuse inference scratch tensors",
    category: "merged",
    statusBadge: "Merged · @pranavgundu",
    language: "Rust",
    subsystem: "Vision Pipeline / OpenCV",
    diffStat: "+175 / -21",
    changedFiles: 3,
    date: "2026-11-29",
    files: [
      "crates/gaze-vision/src/detect.rs",
      "crates/gaze-vision/src/face.rs",
      "crates/gazed/src/recognize.rs"
    ],
    brief:
      "Eliminated ~3.9 MB per frame of heap churn during infrared face unlock by skipping redundant `BGR → RGB` conversions on monochrome frames and reusing scratch buffers across detections.",
    problem:
      "Every IR camera frame passed through a full `COLOR_BGR2RGB` allocation/conversion even when all three channels were identical (`B == G == R`), and fresh >128 KB buffers were allocated and freed repeatedly per frame.",
    rootCause:
      "`FaceDetector::detect_with_color` converted color channels unconditionally, and both `FaceDetector` and `FaceRecognizer` allocated temporary resize/input matrices inside the hot verification loop.",
    fixSteps: [
      "Added `is_monochrome_bgr` check inside `FaceDetector::detect_with_color` to bypass `COLOR_BGR2RGB` when channels match.",
      "Stored persistent `resized_buf` and `input_buf` scratch buffers on `FaceDetector` and `FaceRecognizer`.",
      "Produced bit-identical model inputs and similarity scores with zero behavior change."
    ],
    verification:
      "Merged by @pranavgundu (2026-11-29). Passed `cargo fmt --check`, `cargo clippy --offline --workspace --exclude gaze-gui --all-targets -- -D warnings`, and workspace unit tests.",
    flow: [
      { label: "Monochrome IR Frame", detail: "IR frames arrive with identical channel values (`B == G == R`)." },
      { label: "3.9 MB/frame Churn", detail: "Hot loop allocated `COLOR_BGR2RGB` copies plus temporary resize/input tensors every frame." },
      { label: "Bypass + Reuse", detail: "Skips `BGR2RGB` when `is_monochrome_bgr` holds and reuses `resized_buf` / `input_buf`." },
      { label: "Identical Scores", detail: "Removes ~3.9 MB/frame of large heap alloc/free overhead with exact same inference outputs." }
    ]
  },
  {
    id: "gaze-1101",
    shortLabel: "gaze#1101",
    repo: "GunduLabs/gaze",
    num: 1101,
    url: "https://github.com/GunduLabs/gaze/pull/1101",
    title: "perf: faster camera and D-Bus lookups",
    category: "merged",
    statusBadge: "Merged · @pranavgundu",
    language: "Rust",
    subsystem: "Camera Discovery / D-Bus",
    diffStat: "+181 / -39",
    changedFiles: 4,
    date: "2026-11-29",
    files: [
      "crates/gaze-vision/src/camera/mod.rs",
      "crates/gaze-vision/src/camera/source.rs",
      "crates/gazed/src/daemon/access.rs",
      "crates/gazed/src/daemon/verify.rs"
    ],
    brief:
      "Shaved over 210 ms off `VerifyStart` camera lookup (from ~220 ms to ~5–8 ms) by resolving `/dev/v4l/by-path` directly before starting GStreamer, and parallelized independent D-Bus queries via `tokio::join!`.",
    problem:
      "Every unlock prompt waited ~220 ms for GStreamer initialization and `GstDeviceMonitor` just to resolve a known V4L2 camera path, plus serialized independent UPower and session D-Bus calls.",
    rootCause:
      "`open_privileged_kind` ran `gstreamer::init()` eagerly even on direct device nodes, and pre-capture access checks awaited `LidIsPresent`, `LidIsClosed`, `ensure_auth_not_aborted`, and `active_session()` sequentially.",
    fixSteps: [
      "Resolved `pipewiresrc target-object=v4l2_input.*` targets directly via `/dev/v4l/by-path` + `VIDIOC_QUERYCAP` while preserving `check_trusted_node` and GStreamer/libcamera fallbacks.",
      "Deferred `gstreamer::init()` until a GStreamer or libcamera fallback actually executes.",
      "Parallelized independent UPower and login1 D-Bus queries using `tokio::join!`."
    ],
    verification:
      "Merged by @pranavgundu (2026-11-29). Measured `VerifyStart` device resolution drop from ~220 ms to ~5–8 ms on FX608JHR while preserving all security checks.",
    flow: [
      { label: "VerifyStart Trigger", detail: "PAM requests privileged IR camera access and checks lid/session state." },
      { label: "Serial Gst/D-Bus Wait", detail: "Eager `GstDeviceMonitor` (~220 ms) plus sequential UPower/login1 round-trips stalled unlock." },
      { label: "by-path + tokio::join!", detail: "Direct `/dev/v4l/by-path` + `VIDIOC_QUERYCAP` lookup and concurrent D-Bus checks." },
      { label: "~5–8 ms Lookup", detail: "Cuts resolution latency by >96% while preserving GStreamer/libcamera fallback paths." }
    ]
  },
  {
    id: "gaze-1102",
    shortLabel: "gaze#1102",
    repo: "GunduLabs/gaze",
    num: 1102,
    url: "https://github.com/GunduLabs/gaze/pull/1102",
    title: "perf(camera): capture GREY IR via V4L2",
    category: "merged",
    statusBadge: "Merged · @pranavgundu",
    language: "Rust",
    subsystem: "Linux V4L2 mmap",
    diffStat: "+1297 / -116",
    changedFiles: 5,
    date: "2026-11-29",
    files: [
      "crates/gaze-vision/src/camera/mod.rs",
      "crates/gaze-vision/src/camera/v4l2.rs",
      "crates/gaze-vision/src/face.rs",
      "crates/gazed/src/daemon/mod.rs",
      "crates/gazed/src/daemon/verify.rs"
    ],
    brief:
      "Added a direct Linux V4L2 `mmap` backend for monochrome `GREY` IR cameras, dropping camera open latency from ~267 ms (GStreamer pipeline) to ~1.6–2.0 ms and skipping ~691 KB BGR allocations on dark frames.",
    problem:
      "Constructing and tearing down a full GStreamer pipeline for raw 8-bit IR frames took ~267 ms per unlock and materialized ~691 KB BGR `Mat` buffers even for completely dark strobe-off frames.",
    rootCause:
      "There was no lightweight Linux V4L2 capture path for uncompressed `V4L2_PIX_FMT_GREY` sensors, forcing every privileged IR unlock through heavy multimedia graph setup.",
    fixSteps: [
      "Implemented `V4l2IrCamera` with direct `mmap` streaming and instant `VIDIOC_STREAMOFF` teardown.",
      "Preserved `resolve_privileged_node` and `check_trusted_node` checks, automatically falling back to GStreamer for non-`GREY`, YUY2-quirk, `V4L2_CAP_IO_MC`, or virtual devices.",
      "Added `poll_ir_sample` and `IrDarkFrameGate::classify_luma` to compute mean luma directly on raw `GREY` bytes without allocating BGR frames."
    ],
    verification:
      "Merged by @pranavgundu (2026-11-29). Measured camera open dropping from ~267 ms to ~1.6–2.0 ms with instant teardown and full fallback compatibility.",
    flow: [
      { label: "GREY IR Sensor", detail: "Privileged camera outputs uncompressed 8-bit monochrome `V4L2_PIX_FMT_GREY`." },
      { label: "GStreamer Overhead", detail: "Pipeline setup/teardown cost ~267 ms and dark frames still allocated ~691 KB BGR mats." },
      { label: "V4L2 mmap Backend", detail: "Direct kernel `mmap` ring + raw-byte `classify_luma` dark gate; safe fallback on other cams." },
      { label: "~1.6–2.0 ms Open", detail: "Near-instant open/close and zero BGR allocation on dark strobe/ambient frames." }
    ]
  },
  {
    id: "gaze-1119",
    shortLabel: "gaze#1119",
    repo: "GunduLabs/gaze",
    num: 1119,
    url: "https://github.com/GunduLabs/gaze/pull/1119",
    title: "perf(gazed): prewarm IR V4L2 camera on resume",
    category: "merged",
    statusBadge: "Merged · @pranavgundu",
    language: "Rust",
    subsystem: "systemd-logind / Wake",
    diffStat: "+300 / -3",
    changedFiles: 8,
    date: "2026-12-03",
    files: [
      "crates/gaze-vision/src/camera/mod.rs",
      "crates/gaze-vision/src/camera/v4l2.rs",
      "crates/gazed/src/daemon/config.rs",
      "crates/gazed/src/daemon/interface.rs",
      "crates/gazed/src/daemon/mod.rs",
      "crates/gazed/src/daemon/verify.rs",
      "crates/gazed/src/daemon/watch.rs",
      "crates/gazed/src/main.rs"
    ],
    brief:
      "Overlapped the ~228 ms cold UVC sensor boot with laptop wake by pre-warming the V4L2 IR handle on `PrepareForSleep(false)`, guarded by a 4-second monotonic TTL and strict lid/lease safety checks.",
    problem:
      "Waking a suspended laptop to unlock paid an extra ~228 ms waiting for the USB IR sensor to power up inside `VerifyStart`, even though the screen was already resuming.",
    rootCause:
      "The daemon waited until the user hit the lock screen before opening the V4L2 IR handle, leaving the UVC wake latency fully exposed on the critical authentication path.",
    fixSteps: [
      "Subscribed to `org.freedesktop.login1.Manager.PrepareForSleep(false)` inside `watch_resume` to pre-open `Camera::prewarm_ir_privileged` during resume.",
      "Guarded the warmed handle with `WARM_IR_TTL` (`4000 ms` monotonic-generation expiry) and invalidated immediately on suspend, config reload, or `enroll_start_on`.",
      "Skipped pre-warm when `ir_waits_for_rgb`, lid is closed, or `camera_lease` is contended, re-checking sleeping/lease state after opening."
    ],
    verification:
      "Merged by @pranavgundu (2026-12-03). Eliminates cold ~228 ms UVC boot from wake unlocks with fail-closed anti-replay and single-function camera protections.",
    flow: [
      { label: "PrepareForSleep(false)", detail: "logind notifies `gazed` immediately as the laptop exits suspend." },
      { label: "Safety Guards", detail: "Verifies `!sleeping`, lid state, uncontended `camera_lease`, and `!ir_waits_for_rgb`." },
      { label: "4 s Monotonic Warm", detail: "Pre-opens V4L2 handle behind `WARM_IR_TTL` (dropped on suspend/config/enroll)." },
      { label: "Instant Wake Auth", detail: "Overlaps ~228 ms USB sensor boot with display wake instead of stalling lock-screen unlock." }
    ]
  },
  {
    id: "gaze-1317",
    shortLabel: "gaze#1317",
    repo: "GunduLabs/gaze",
    num: 1317,
    url: "https://github.com/GunduLabs/gaze/pull/1317",
    title: "refactor: satisfy clippy 1.101",
    category: "merged",
    statusBadge: "Merged · @pranavgundu",
    language: "Rust",
    subsystem: "Lint / Toolchain",
    diffStat: "+2 / -2",
    changedFiles: 2,
    date: "2026-12-25",
    files: [
      "crates/gaze-vision/src/camera/mod.rs",
      "crates/gazed/src/liveness.rs"
    ],
    brief:
      "Restored green `-D warnings` Clippy builds on Rust 1.101.0 with a minimal 2-line change replacing `bool::then` closures around non-trapping IEEE 754 float division with `bool::then_some`.",
    problem:
      "Upgrading to Rust `1.101.0` broke `cargo clippy --workspace --all-targets -- -D warnings` with two `clippy::unnecessary_lazy_evaluations` failures.",
    rootCause:
      "Rust `1.101.0` broadened `unnecessary_lazy_evaluations` to catch `bool::then(|| ...)` when the closure performs only IEEE 754 floating-point division (which cannot trap on zero).",
    fixSteps: [
      "Updated `video_info_fps` in `crates/gaze-vision/src/camera/mod.rs:265` to use `bool::then_some`.",
      "Updated `eye_motion_is_live` in `crates/gazed/src/liveness.rs:354` to use `bool::then_some`.",
      "Confirmed zero behavioral change since float division is side-effect free and non-trapping."
    ],
    verification:
      "Merged same day by @pranavgundu (2026-12-25). Restores clean `cargo clippy --workspace --all-targets -- -D warnings` on Rust 1.101.0.",
    flow: [
      { label: "Rust 1.101 Lint", detail: "Newer Clippy flags lazy closures wrapping non-trapping float division." },
      { label: "2 Call Sites", detail: "`video_info_fps` and `eye_motion_is_live` tripped `-D warnings`." },
      { label: "bool::then_some", detail: "Minimal 2-line swap with identical runtime behavior." },
      { label: "CI Restored", detail: "Clean zero-warning Clippy pass across the workspace." }
    ]
  },
  {
    id: "gaze-1318",
    shortLabel: "gaze#1318",
    repo: "GunduLabs/gaze",
    num: 1318,
    url: "https://github.com/GunduLabs/gaze/pull/1318",
    title: "perf: skip dim IR conversion",
    category: "merged",
    statusBadge: "Merged · @pranavgundu",
    language: "Rust",
    subsystem: "IR Dark Gate",
    diffStat: "+56 / -1",
    changedFiles: 2,
    date: "2026-12-25",
    files: [
      "crates/gaze-vision/src/face.rs",
      "crates/gazed/src/daemon/verify.rs"
    ],
    brief:
      "Restored zero-allocation frame skipping on steady-dim non-strobing IR streams by adding `IrDarkFrameGate::sample_min_lit_luma()`, without breaking dim strobe-lit cameras.",
    problem:
      "After an earlier dim strobe fix (`#1142`), steady-dim non-strobing IR streams began materializing full BGR `Mat` buffers for frames that the dark gate still discarded.",
    rootCause:
      "The camera sampling threshold dropped below `threshold` even when no black strobe gap had occurred, forcing unnecessary buffer conversion before `classify_luma` rejected the frame.",
    fixSteps: [
      "Added `IrDarkFrameGate::sample_min_lit_luma(&self) -> u8` while keeping `min_lit_luma(&self)` intact.",
      "Passed `sample_min_lit_luma()` into `cam.next_ir_sample_interruptible(...)` inside `verify.rs`.",
      "Added 3 unit tests covering steady-dim frames, strobe gap transitions (`<= 2`), and low thresholds (`< 5`)."
    ],
    verification:
      "Merged same day by @pranavgundu (2026-12-25). Identical `classify_luma` decisions verified across both V4L2 and GStreamer paths.",
    flow: [
      { label: "Steady-Dim IR", detail: "Non-strobing dim IR stream delivers frames below usable luma threshold." },
      { label: "Unneeded Conversion", detail: "Camera path materialized BGR frames that `dark_gate` immediately skipped." },
      { label: "sample_min_lit_luma", detail: "Keeps steady-dim threshold high while dropping after black strobe gaps (`<= 2`)." },
      { label: "Zero-Alloc Skip", detail: "Restores fast dark-frame rejection with 3 unit tests covering edge cases." }
    ]
  },
  {
    id: "dreamshift-8238",
    shortLabel: "dreamshift#8238",
    repo: "dreamshiftdev/dreamshift",
    num: 8238,
    url: "https://github.com/dreamshiftdev/dreamshift/pull/8238",
    title: "Undo: fetch unfolded events before blocking fork undo",
    category: "merged",
    statusBadge: "Merged · @janik-sauerbier",
    language: "TypeScript / React",
    subsystem: "Frontend Undo State",
    diffStat: "+5 / -4",
    changedFiles: 1,
    date: "2026-12-27",
    files: [
      "web/App.tsx"
    ],
    brief:
      "Fixed a subtle undo bug when **Fold finished turns** was enabled: undoing a freshly forked chat falsely refused because it read folded page data instead of unfolded events.",
    problem:
      "With **Fold finished turns** turned on, clicking Undo right after forking a chat counted the copied history as new work and refused to delete the untouched fork.",
    rootCause:
      "`loadEvents` stored `?folded=1` pages where the `\"Forked from …\"` status marker sat hidden inside the copied turn's `fold` item, so `chatWentOn(storedChat(id))` misread copied history as newly added turns.",
    fixSteps: [
      "Fetches unfolded events (`api.events(id)`) before running `chatWentOn` inside fork undo, failing closed on fetch errors or real new work.",
      "Re-checks `tasksRef.current.some((x) => x.id === id)` before deleting after the `await`.",
      "Wraps the delete request in `quiet(...)` so undoing a fork never records a spurious `\"Deleted a chat\"` undo entry."
    ],
    verification:
      "Merged same day by @janik-sauerbier (2026-12-27), closing issue #8221.",
    flow: [
      { label: "Folded Turns Enabled", detail: "`loadEvents` caches `?folded=1` with fork marker nested inside a `fold` item." },
      { label: "False Undo Block", detail: "`chatWentOn` sees copied history as new work and refuses to undo an untouched fork." },
      { label: "Unfolded Event Check", detail: "Fetches `api.events(id)` first, checks task existence, and wraps delete in `quiet(...)`." },
      { label: "Clean Fork Undo", detail: "Untouched forks undo cleanly while genuine new turns stay protected (fail-closed)." }
    ]
  },
  {
    id: "gtk4-rs-2413",
    shortLabel: "gtk4-rs#2413",
    repo: "gtk-rs/gtk4-rs",
    num: 2413,
    url: "https://github.com/gtk-rs/gtk4-rs/pull/2413",
    title: "gdk4: Preserve reference count in Surface::destroy",
    category: "merged",
    statusBadge: "Merged · @sdroege",
    language: "Rust / GObject FFI",
    subsystem: "gdk4 / Wayland",
    diffStat: "+13 / -7",
    changedFiles: 3,
    date: "2026-12-12",
    files: [
      "gdk4/Gir.toml",
      "gdk4/src/auto/surface.rs",
      "gdk4/src/surface.rs"
    ],
    brief:
      "Eliminated a double-unref GObject critical assertion on Wayland by marking `Gdk.Surface::destroy` as a manual binding that preserves the Rust wrapper's reference count.",
    problem:
      "Dropping a `gdk::Surface` on Wayland after calling `surface.destroy()` emitted `GLib-GObject-CRITICAL: g_object_unref: assertion 'G_IS_OBJECT (object)' failed`.",
    rootCause:
      "Upstream `gdk_surface_destroy()` unconditionally decrements the surface's refcount, even though `Gdk-4.0.gir` marks the parameter `transfer-ownership=\"none\"`. Auto-generated code passed `to_glib_none().0`, causing Rust's `Drop` to double-unref a freed object.",
    fixSteps: [
      "Marked `Gdk.Surface::destroy` as `manual = true` in `gdk4/Gir.toml` (`doc_trait_name = \"SurfaceExtManual\"`).",
      "Removed the unsafe auto-generated binding from `gdk4/src/auto/surface.rs`.",
      "Implemented the manual safe wrapper in `gdk4/src/surface.rs` preserving the surface reference count for `Drop`."
    ],
    verification:
      "Merged by @sdroege (2026-12-12), fixing issue #2292 in gtk-rs/gtk4-rs.",
    flow: [
      { label: "GIR Metadata Mismatch", detail: "`Gdk-4.0.gir` declares `transfer-ownership=\"none\"` even though C decrements refcount." },
      { label: "Double g_object_unref", detail: "Calling `surface.destroy()` then dropping the Rust `gdk::Surface` hit freed memory." },
      { label: "Manual Binding", detail: "Moved `Surface::destroy` to `SurfaceExtManual` in `Gir.toml` preserving refcount." },
      { label: "Safe Wayland Drop", detail: "Clean teardown with zero `G_IS_OBJECT` critical assertions." }
    ]
  },
  {
    id: "gtk-rs-core-2135",
    shortLabel: "gtk-rs-core#2135",
    repo: "gtk-rs/gtk-rs-core",
    num: 2135,
    url: "https://github.com/gtk-rs/gtk-rs-core/pull/2135",
    title: "gio: Validate D-Bus registration and subscription preconditions",
    category: "merged",
    statusBadge: "Merged · @sdroege",
    language: "Rust / GLib FFI",
    subsystem: "gio / D-Bus Safety",
    diffStat: "+164 / -13",
    changedFiles: 3,
    date: "2026-12-28",
    files: [
      "gio/src/dbus.rs",
      "gio/src/dbus_connection.rs",
      "gio/tests/dbus_peer.rs"
    ],
    brief:
      "Closed instant Undefined Behavior in safe Rust `gio` D-Bus wrappers by validating object paths, interface names, and flags before FFI instead of passing GLib's `0` failure sentinel into `NonZeroU32::new_unchecked(0)`.",
    problem:
      "Passing invalid D-Bus names, object paths, or mutually exclusive signal flags to safe Rust `gio` helpers triggered immediate Undefined Behavior with no `GError` returned.",
    rootCause:
      "GLib's `g_dbus_connection_*` and `g_bus_{own,watch}_name*` return `0` on `g_return_val_if_fail(...)`, and safe Rust wrappers converted that return value unconditionally via `NonZeroU32::new_unchecked(id)`.",
    fixSteps: [
      "Asserted `glib::Variant::is_object_path(...)` and `crate::dbus_is_interface_name(...)` before FFI in `RegistrationBuilder::build`, `export_action_group`, and `export_menu_model`.",
      "Replaced `NonZeroU32::new_unchecked(id)` across registration, export, and `add_filter` entry points with checked conversions.",
      "Added regression coverage in `gio/tests/dbus_peer.rs`."
    ],
    verification:
      "Merged by @sdroege (2026-12-28), fixing issue #1754 in gtk-rs/gtk-rs-core.",
    flow: [
      { label: "Invalid D-Bus Arg", detail: "Caller passes a malformed object path, interface name, or bad flag combination." },
      { label: "0 → new_unchecked", detail: "GLib returns `0` sentinel without `GError`; Rust passed `0` into `NonZeroU32::new_unchecked`." },
      { label: "Precondition Assert", detail: "Validates path/interface/flag invariants prior to FFI and checks returned IDs." },
      { label: "UB Eliminated", detail: "Safe Rust wrappers fail cleanly with deterministic assertions and regression tests." }
    ]
  },
  {
    id: "dash-to-dock-2817",
    shortLabel: "dash-to-dock#2817",
    repo: "ubuntu/dash-to-dock",
    num: 2817,
    url: "https://github.com/ubuntu/dash-to-dock/pull/2817",
    title: "docking: Respect RTL text direction when scrolling to switch workspaces",
    category: "merged",
    statusBadge: "Merged · @3v1n0",
    language: "JavaScript / GJS",
    subsystem: "GNOME Shell RTL",
    diffStat: "+3 / -0",
    changedFiles: 1,
    date: "2026-12-14",
    files: [
      "docking.js"
    ],
    brief:
      "Fixed backwards horizontal workspace scrolling on Ubuntu Dock under Arabic/Hebrew RTL locales with a surgical 3-line fix matching GNOME Shell's own direction mapping.",
    problem:
      "In horizontal workspace layouts under RTL locales, scrolling over Ubuntu Dock switched workspaces in the opposite direction compared to GNOME Shell.",
    rootCause:
      "`_optionalScrollWorkspaceSwitch` hardcoded `Meta.MotionDirection.LEFT` / `RIGHT` instead of checking `Clutter.get_default_text_direction() === Clutter.TextDirection.RTL` (as GNOME's `WindowManager.handleWorkspaceScroll` does).",
    fixSteps: [
      "Updated the horizontal branch inside `onScrollEvent` in `docking.js` to swap `RIGHT`/`LEFT` when text direction is RTL.",
      "Left LTR horizontal and vertical workspace layouts untouched."
    ],
    verification:
      "Merged by @3v1n0 (2026-12-14), fixing issue #2795. Passed `make`, `make _build`, `make check` (ESLint 9, 0 errors/warnings), and GJS LTR/RTL tests.",
    flow: [
      { label: "RTL Desktop Locale", detail: "GNOME Shell reverses horizontal workspaces under Arabic/Hebrew locales." },
      { label: "Hardcoded Direction", detail: "`docking.js` mapped scroll direction identically in LTR and RTL." },
      { label: "3-Line Direction Check", detail: "Branches on `Clutter.TextDirection.RTL` to match `WindowManager.handleWorkspaceScroll`." },
      { label: "Natural Scroll Parity", detail: "Dock scrolling aligns cleanly with GNOME Shell across LTR and RTL layouts." }
    ]
  },

  // ── Active Open Engineering PRs (10) ──────────────────────────────────────
  {
    id: "valkey-6117",
    shortLabel: "valkey#6117",
    repo: "valkey-io/valkey",
    num: 6117,
    url: "https://github.com/valkey-io/valkey/pull/6117",
    title: "Do not reuse sync RDB with trailing bytes as AOF base",
    category: "open",
    statusBadge: "Open PR · C",
    language: "C",
    subsystem: "Replication / AOF Security",
    diffStat: "+118 / -24",
    changedFiles: 5,
    date: "2026-12-21",
    files: [
      "src/aof.c",
      "src/rdb.c",
      "src/rdb.h",
      "src/replication.c",
      "tests/integration/replication-aof-sync.tcl"
    ],
    brief:
      "Closed a replication-to-AOF boundary bug where trailing bytes past an RDB EOF could be silently replayed as raw commands on restart, bypassing `processCommand()` ACL and `enable-debug-command` / `enable-module-command` guards.",
    problem:
      "After a disk-based full sync with `aof-use-rdb-preamble yes`, a replica reused `server.rdb_filename` as its new AOF base without confirming EOF. Trailing bytes ignored during sync could later be executed through `cmd->proc()` on restart with `aof-integrity-check no`, bypassing `processCommand()` checks.",
    rootCause:
      "`replicaLoadPrimaryRDBFromDisk()` stopped reading at the RDB EOF checksum without comparing `ftello(fp)` against `sb.st_size`, so extra bytes appended to the synced file survived directly into the AOF base preamble.",
    fixSteps: [
      "Added `rdbLoadWithEofCheck()` to verify `ftello(fp) == sb.st_size` after `rioReleaseFileBuffer()`, failing closed if `fstat()`, release, or `ftello()` fails.",
      "Propagated the exact EOF check result through `replicaLoadPrimaryRDBFromDisk()` into AOF base adoption.",
      "Added Tcl integration regression tests inside `tests/integration/replication-aof-sync.tcl`."
    ],
    verification:
      "Open PR #6117 fixing issue #6077. Includes automated Tcl integration test covering trailing bytes past RDB EOF during disk-based full sync.",
    flow: [
      { label: "Full Sync RDB", detail: "Replica downloads `server.rdb_filename` with AOF preamble enabled." },
      { label: "Trailing Bytes Ignored", detail: "RDB loader stops at checksum EOF, leaving appended tail bytes unverified in the file." },
      { label: "rdbLoadWithEofCheck", detail: "Compares `ftello(fp) == sb.st_size` after buffer release; fails closed on mismatch." },
      { label: "Guard Bypass Blocked", detail: "Trailing bytes are never adopted as an AOF base or replayed past `processCommand()`." }
    ]
  },
  {
    id: "valkey-6118",
    shortLabel: "valkey#6118",
    repo: "valkey-io/valkey",
    num: 6118,
    url: "https://github.com/valkey-io/valkey/pull/6118",
    title: "Reject scripting and MULTI commands on slot import clients",
    category: "open",
    statusBadge: "Open PR · C",
    language: "C",
    subsystem: "Cluster / ACL Enforcement",
    diffStat: "+121 / -2",
    changedFiles: 4,
    date: "2026-12-21",
    files: [
      "src/commands.def",
      "src/commands/cluster-syncslots.json",
      "src/server.c",
      "tests/unit/cluster/acl.tcl"
    ],
    brief:
      "Blocked scripting (`EVAL`/`FCALL`) and `MULTI`/`EXEC` commands on `CLUSTER SYNCSLOTS ESTABLISH` slot-import clients so ACL-denied sub-commands can never slip through replication unchecked to replicas.",
    problem:
      "Slot import clients kept the caller's ACL user while forwarding raw commands to replicas (where `c->user == NULL`). Lua `server.pcall()` calls failing ACL checks returned normally on the primary and then executed unchecked on replicas; `MULTI` could also bypass `processCommand()` guards.",
    rootCause:
      "`VM_CallArgv()` only enforces ACLs when `ctx->client->user` is set, and `commandProcessed()` forwarded raw scripting/`MULTI` streams from slot-import connections without disallowing them.",
    fixSteps: [
      "Rejected `EVAL`, `EVALSHA`, `EVAL_RO`, `EVALSHA_RO`, `FCALL`, `FCALL_RO`, and `MULTI`/`EXEC` on slot-import clients.",
      "Prevented queuing `CLUSTER SYNCSLOTS` inside `MULTI` to avoid bypassing `processCommand()` checks at `EXEC` time.",
      "Added unit tests in `tests/unit/cluster/acl.tcl` and updated command metadata definitions."
    ],
    verification:
      "Open PR #6118 fixing issue #6078. Verified via cluster ACL unit tests covering slot-import client command rejection.",
    flow: [
      { label: "SYNCSLOTS Client", detail: "Connection enters slot-import mode while keeping the caller's ACL user." },
      { label: "Unchecked Replica Replay", detail: "Failed `server.pcall()` inside `EVAL`/`FCALL` still forwarded raw to replicas with `user == NULL`." },
      { label: "Command Guard", detail: "Rejects scripting and `MULTI`/`EXEC` (and `CLUSTER SYNCSLOTS` inside `MULTI`)." },
      { label: "ACL Parity Preserved", detail: "Slot-migration streams stay strictly within allowed commands across primary and replicas." }
    ]
  },
  {
    id: "valkey-6119",
    shortLabel: "valkey#6119",
    repo: "valkey-io/valkey",
    num: 6119,
    url: "https://github.com/valkey-io/valkey/pull/6119",
    title: "Skip active hash field expiry on entries pending forkless snapshot",
    category: "open",
    statusBadge: "Open PR · C",
    language: "C",
    subsystem: "Forkless RDB / Expire",
    diffStat: "+120 / -1",
    changedFiles: 4,
    date: "2026-12-21",
    files: [
      "src/bgiteration.c",
      "src/bgiteration.h",
      "src/expire.c",
      "tests/integration/rdb.tcl"
    ],
    brief:
      "Prevented consistent forkless RDB snapshots from either dropping entire hashes or emitting corrupt 0-field hashes when active field expiration mutated an entry before background iteration scanned it.",
    problem:
      "During `BGITERATOR_CONSISTENCY_START`, active hash-field expiration could mutate a pre-snapshot hash in place—either bumping `iterator_epoch` so the whole hash (including permanent fields) vanished from the RDB, or emptying the hash and producing `RDB_LOAD_ERR_EMPTY_KEY`.",
    rootCause:
      "`fieldExpireScanCallback()` only checked `bgIteration_isEntryInuse(o)` and did not recognize pre-snapshot hashes still pending background scan before calling `hashTypeDeleteExpiredFields()`.",
    fixSteps: [
      "Added a background-iteration pending-snapshot guard inside `src/bgiteration.{h,c}`.",
      "Updated `fieldExpireScanCallback()` in `src/expire.c` to skip in-place active expiry on entries awaiting consistent forkless snapshot serialization.",
      "Added RDB integration test coverage in `tests/integration/rdb.tcl`."
    ],
    verification:
      "Open PR #6119 fixing issue #6000. Includes Tcl integration test reproducing both pre-snapshot mutation failure modes.",
    flow: [
      { label: "Forkless Consistent Save", detail: "Background iterator begins scanning pre-snapshot keys at `consistent_modification_id`." },
      { label: "In-Place Field Expiry", detail: "`fieldExpireScanCallback` deleted fields directly on an unscanned hash." },
      { label: "Pending-Snapshot Check", detail: "Skips active hash-field expiry when the entry is still pending forkless snapshot scan." },
      { label: "Valid Consistent RDB", detail: "Permanent fields stay preserved and empty 0-field hashes are never serialized." }
    ]
  },
  {
    id: "turso-14110",
    shortLabel: "turso#14110",
    repo: "tursodatabase/turso",
    num: 14110,
    url: "https://github.com/tursodatabase/turso/pull/14110",
    title: "core/translate: skip NotExists for RowSet DELETE on virtual tables",
    category: "open",
    statusBadge: "Open PR · 248/248 CI Green",
    language: "Rust",
    subsystem: "SQL VM Bytecode Emitter",
    diffStat: "+31 / -10",
    changedFiles: 2,
    date: "2026-12-22",
    files: [
      "core/translate/emitter/delete.rs",
      "testing/system/vtab.test"
    ],
    brief:
      "Fixed a SQL VM panic on writable virtual tables (`DELETE FROM kv WHERE key IN (SELECT 'a')`) by skipping B-tree-only `Insn::NotExists` emissions when deleting through a two-pass `RowSet` plan.",
    problem:
      "Any `DELETE` on a writable virtual table that took the two-pass `RowSet` plan (such as `IN`, `EXISTS`, `NOT IN`, or correlated subqueries) panicked with `NotExists on unexpected cursor`.",
    rootCause:
      "`emit_delete_insns_when_triggers_present` emitted `Insn::NotExists` unconditionally before checking whether the target was a virtual table, even though `emit_delete_rowset` closes the table cursor and `op_vupdate` resolves virtual tables via `cursor_ref`.",
    fixSteps: [
      "Checked for virtual tables before emitting `Insn::NotExists` in `core/translate/emitter/delete.rs`.",
      "Left standard B-tree `DELETE` trigger/existence checks unchanged.",
      "Added regression cases inside `testing/system/vtab.test`."
    ],
    verification:
      "Open PR #14110 (Autofixer LGTM, owner `avinassh`). 248/248 CI checks green on GitHub.",
    flow: [
      { label: "RowSet DELETE on vtab", detail: "Subquery `IN`/`EXISTS` triggers two-pass `RowSet` delete plan on a virtual table." },
      { label: "Closed Cursor Panic", detail: "Emitter emitted B-tree-only `Insn::NotExists` after closing the cursor → panic." },
      { label: "Skip for Virtual Table", detail: "Guards `Insn::NotExists` so `op_vupdate` executes through `cursor_ref` cleanly." },
      { label: "Panic Eliminated", detail: "Two-pass `RowSet` deletes succeed cleanly on writable virtual tables." }
    ]
  },
  {
    id: "turso-14316",
    shortLabel: "turso#14316",
    repo: "tursodatabase/turso",
    num: 14316,
    url: "https://github.com/tursodatabase/turso/pull/14316",
    title: "postgres: populate pg_tables.hasindexes from pg_class.relhasindex",
    category: "open",
    statusBadge: "Open PR · 271/271 CI Green",
    language: "Rust",
    subsystem: "PostgreSQL Catalog Frontend",
    diffStat: "+122 / -4",
    changedFiles: 2,
    date: "2026-12-26",
    files: [
      "postgres/frontend/catalog.rs",
      "postgres/frontend/classes.rs"
    ],
    brief:
      "Fixed `pg_tables.hasindexes` returning `false` even for indexed/primary-key tables by loading the already-persisted `pg_class.relhasindex` column into `RelationClass`.",
    problem:
      "Querying `SELECT tablename, hasindexes FROM pg_tables` always returned `f` even after creating a table with a `PRIMARY KEY`, `UNIQUE` constraint, or secondary index—breaking PostgreSQL client introspection.",
    rootCause:
      "`PgTablesTable::load_rows` hardcoded `0` for `hasindexes` because `ClassCatalog` never loaded the existing `pg_class.relhasindex` column from disk into its in-memory `RelationClass` struct.",
    fixSteps: [
      "Loaded `relhasindex` into `RelationClass` via `LOADED_COLUMNS` and `class_from_row` (strictly rejecting values other than `0` and `1`).",
      "Updated `hasindexes` output in `PgTablesTable::load_rows` and maintained `relhasindex = true` when indexes/keys are added.",
      "Matched PostgreSQL semantics where `DROP INDEX` leaves `relhasindex` set."
    ],
    verification:
      "Open PR #14316 — 271/271 CI checks green.",
    flow: [
      { label: "pg_tables Query", detail: "PostgreSQL client inspects `hasindexes` for a table with PK/UNIQUE/index." },
      { label: "Hardcoded 0", detail: "`PgTablesTable::load_rows` ignored persisted `pg_class.relhasindex` and emitted `f`." },
      { label: "Catalog Projection", detail: "Loads `relhasindex` (validating `0|1`) into `RelationClass` and serves it in `pg_tables`." },
      { label: "Postgres Parity", detail: "Returns `t` accurately for indexed tables across 271/271 green CI checks." }
    ]
  },
  {
    id: "candle-4300",
    shortLabel: "candle#4300",
    repo: "huggingface/candle",
    num: 4300,
    url: "https://github.com/huggingface/candle/pull/4300",
    title: "candle-core: add x86 repacked Q5K matmul tile",
    category: "open",
    statusBadge: "Open PR · LGTM",
    language: "Rust / x86 SIMD",
    subsystem: "Quantized Inference Kernels",
    diffStat: "+301 / -5",
    changedFiles: 1,
    date: "2026-12-19",
    files: [
      "candle-core/src/quantized/repack_x86.rs"
    ],
    brief:
      "Added repacked `TileQ5K` SIMD matrix-multiplication kernels for AVX-512-VNNI, AVX-VNNI, and AVX2 in `candle-core`, accelerating `Q5_K_M` quantized inference prefill batches (`m > 1`) by 3.5–6.8× on x86_64.",
    problem:
      "`repack_x86::select()` only supported `Q4K`, `Q6K`, and `Q8_0`, forcing heavily used `Q5_K_M` LLM weights onto the slower generic `k_quants::matmul` path on x86_64 CPUs.",
    rootCause:
      "No repacked 16-row tile layout or SIMD kernel existed for 5-bit `Q5K` weights combining `qs` nibbles and `qh` high-bit planes.",
    fixSteps: [
      "Added `TileQ5K` & `pack_q5k` storing pre-unpacked per-subblock `scales`/`mins` and unsigned 5-bit weights (`0..=31`) in `[k4-group (64)][row (16)][4 bytes]` layout.",
      "Enabled `Q5K` inside `select()` for `m > 1` (matching `Q6K`), keeping single-token decode (`m == 1`) on compact `BlockQ5K` / `vec_dot_q5k_q8k`.",
      "Implemented `kernels::q5k_tile` across AVX-512-VNNI, AVX-VNNI, and AVX2 with paired subblock accumulators."
    ],
    verification:
      "Open PR #4300 fixing issue #4029 (LGTM). Measured 4.9–5.0× AVX-VNNI and 3.5–6.8× AVX2 speedups on `Q5K` matmul tiles.",
    flow: [
      { label: "Q5_K_M Weights", detail: "Model loads 5-bit quantized weights (`qs` nibbles + `qh` bit planes) on x86_64." },
      { label: "Generic Fallback", detail: "`repack_x86::select()` skipped `Q5K`, running un-tiled scalar/generic matmul." },
      { label: "TileQ5K SIMD Pack", detail: "Repacks weights & scales into `[64][16][4]` tiles for AVX-512-VNNI / AVX-VNNI / AVX2." },
      { label: "3.5–6.8× Prefill", detail: "Accelerates `m > 1` matmul while keeping `m == 1` decode compact." }
    ]
  },
  {
    id: "reqwest-3164",
    shortLabel: "reqwest#3164",
    repo: "seanmonstar/reqwest",
    num: 3164,
    url: "https://github.com/seanmonstar/reqwest/pull/3164",
    title: "http3: send safe requests via quinn Connecting::into_0rtt when tls_early_data is enabled",
    category: "open",
    statusBadge: "Open PR · Rust",
    language: "Rust / HTTP/3",
    subsystem: "QUIC / 0-RTT Pool",
    diffStat: "+488 / -38",
    changedFiles: 5,
    date: "2026-12-19",
    files: [
      "src/async_impl/client.rs",
      "src/async_impl/h3_client/connect.rs",
      "src/async_impl/h3_client/mod.rs",
      "src/async_impl/h3_client/pool.rs",
      "tests/http3.rs"
    ],
    brief:
      "Enabled real HTTP/3 0-RTT early data in `reqwest` when `tls_early_data(true)` is set, calling `quinn::Connecting::into_0rtt()` for safe requests and evicting only the rejected connection on 0-RTT rejection.",
    problem:
      "Even after callers opted into `ClientBuilder::tls_early_data(true)`, resumed HTTP/3 connections never sent 0-RTT early data and always stalled for a full handshake round-trip.",
    rootCause:
      "`H3Connector` always awaited `endpoint.connect(..)` to full completion and never copied `tls.enable_early_data` into `H3ClientConfig` or invoked `quinn::Connecting::into_0rtt()`.",
    fixSteps: [
      "Copied `tls.enable_early_data` into `H3ClientConfig`, extracted `build_h3_connection`, and called `connecting.into_0rtt()` when `allow_0rtt && enable_early_data`.",
      "Tracked monotonic connection `id` and `Option<watch::Receiver<Option<bool>>>` for `ZeroRttAccepted` inside `PoolClient`.",
      "Added `Pool::remove_if_id` so a 0-RTT rejection evicts strictly the rejected connection without disturbing newer pooled entries, plus integration tests in `tests/http3.rs`."
    ],
    verification:
      "Open PR #3164 fixing issue #3148. Covered by end-to-end HTTP/3 tests in `tests/http3.rs`.",
    flow: [
      { label: "tls_early_data(true)", detail: "Caller enables TLS early data for safe resumed HTTP/3 requests." },
      { label: "Full Handshake Wait", detail: "`H3Connector` ignored `enable_early_data` and awaited full handshake completion." },
      { label: "into_0rtt + Pool ID", detail: "Calls `connecting.into_0rtt()` and tracks `ZeroRttAccepted` per monotonic pool ID." },
      { label: "True H3 0-RTT", detail: "Sends safe requests in 0-RTT and safely evicts only the rejected connection on fallback." }
    ]
  },
  {
    id: "edgejs-201",
    shortLabel: "edgejs#201",
    repo: "wasmerio/edgejs",
    num: 201,
    url: "https://github.com/wasmerio/edgejs/pull/201",
    title: "fix(fs): default numeric flags without access mode to O_RDONLY",
    category: "open",
    statusBadge: "Open PR · V8 CI Green",
    language: "JavaScript / WASIX",
    subsystem: "node:fs Compatibility",
    diffStat: "+296 / -0",
    changedFiles: 3,
    date: "2026-12-28",
    files: [
      "lib/internal/fs/utils.js",
      "tests/CMakeLists.txt",
      "tests/js/fs-numeric-flags-rdonly.js"
    ],
    brief:
      "Fixed `EINVAL` crashes when passing numeric `0`, `O_CREAT`, or `O_DIRECTORY` to `fs.open*` / `fs.readFile*` on WASIX, where `O_RDONLY` is non-zero (`0x4000000`) unlike Linux/macOS/Windows.",
    problem:
      "Node.js code passing numeric `0` or non-access flags without an explicit access mode failed immediately with `EINVAL` under WASIX.",
    rootCause:
      "Unlike POSIX platforms where `O_RDONLY === 0`, WASIX defines `O_RDONLY = 0x4000000`. `stringToFlags()` in `lib/internal/fs/utils.js` returned numeric flags unchanged, omitting the read access bit.",
    fixSteps: [
      "In `stringToFlags()`, when `typeof flags === 'number'`, `O_RDONLY !== 0`, and `(flags & (O_RDONLY | O_WRONLY | O_RDWR)) === 0`, returned `flags | O_RDONLY`.",
      "Left explicit `O_RDONLY`, `O_WRONLY`, and `O_RDWR` combinations untouched.",
      "Added `tests/js/fs-numeric-flags-rdonly.js` and registered CTest `edge.fs_numeric_flags_rdonly`."
    ],
    verification:
      "Open PR #201 fixing issue #184. Verified on WASIX CI artifacts (4/4 repro cases fixed) and Node 24.15.0; CI run `52222270719` passed all V8 Linux/macOS/WASIX + framework + bench jobs (3 `build-quickjs-*` failures are unrelated upstream drift).",
    flow: [
      { label: "fs.openSync(p, 0)", detail: "Caller passes `0`, `O_CREAT`, or `O_DIRECTORY` expecting default read-only mode." },
      { label: "WASIX O_RDONLY != 0", detail: "`O_RDONLY` is `0x4000000` on WASIX; missing access bit returned `EINVAL`." },
      { label: "OR in O_RDONLY", detail: "`stringToFlags()` applies `flags | O_RDONLY` when no access mode bit is set." },
      { label: "Node Parity Green", detail: "Passes WASIX repro, Node 24.15.0, and V8 Linux/macOS/WASIX CI suites." }
    ]
  },
  {
    id: "coreutils-17553",
    shortLabel: "coreutils#17553",
    repo: "uutils/coreutils",
    num: 17553,
    url: "https://github.com/uutils/coreutils/pull/17553",
    title: "rm: ignore missing entries removed concurrently under -f",
    category: "open",
    statusBadge: "Open PR · 102/102 CI Green",
    language: "Rust",
    subsystem: "rm / Concurrency & WASI",
    diffStat: "+163 / -85",
    changedFiles: 3,
    date: "2026-12-15",
    files: [
      "src/uu/rm/src/platform/unix.rs",
      "src/uu/rm/src/rm.rs",
      "tests/by-util/test_rm.rs"
    ],
    brief:
      "Stopped `rm -rf` from failing when another process deletes an entry mid-traversal, while still reporting real errors like `PermissionDenied` and handling multi-chunk WASI `fd_readdir` directories.",
    problem:
      "Running `rm -rf` concurrently against a directory being pruned by another process failed spuriously with `NotFound` errors instead of silently succeeding like GNU `rm`.",
    rootCause:
      "Multiple unlink/dir-inspection helper paths did not consistently filter `ErrorKind::NotFound` when `--force` was active (especially before `is_readable`/`read_dir`), and the non-Unix recursive fallback unlinked during iteration.",
    fixSteps: [
      "Centralized `handle_error_with_force` and `is_ignored_missing` in `src/uu/rm/src/rm.rs`, ignoring `NotFound` under `--force` while keeping `PermissionDenied` and `reopen_parent` errors reported.",
      "Updated Unix and non-Unix/WASI remove helpers to handle vanished entries consistently.",
      "Collected directory entries before unlinking in the non-Unix/WASI recursive fallback and re-scanned on `DirectoryNotEmpty`."
    ],
    verification:
      "Open PR #17553 fixing issue #17541. Rebased by maintainer `@sylvestre` (`0d95b5e6`); 102/102 CI checks green including `Run GNU tests (native)` with 0 failures.",
    flow: [
      { label: "Concurrent rm -rf", detail: "Another process removes a file or subdir between `readdir` and `unlink`." },
      { label: "Spurious NotFound", detail: "Unfiltered `NotFound` failed `--force` instead of matching GNU `rm` behavior." },
      { label: "is_ignored_missing", detail: "Unified `NotFound` suppression under `-f` plus safe non-Unix/WASI re-scan." },
      { label: "GNU Tests Green", detail: "Rebased by `@sylvestre`; native GNU `rm` test suite passes with 0 failures." }
    ]
  },
  {
    id: "dash-to-dock-2818",
    shortLabel: "dash-to-dock#2818",
    repo: "ubuntu/dash-to-dock",
    num: 2818,
    url: "https://github.com/ubuntu/dash-to-dock/pull/2818",
    title: "docking: Allow scroll workspace switching in overview windows view",
    category: "open",
    statusBadge: "Open PR · 2/2 CI Green",
    language: "JavaScript / GJS",
    subsystem: "GNOME Shell Overview",
    diffStat: "+32 / -25",
    changedFiles: 1,
    date: "2026-12-07",
    files: [
      "docking.js"
    ],
    brief:
      "Allowed scrolling over Ubuntu Dock to switch workspaces inside the GNOME Overview windows picker while keeping the app grid and search views untouched, and avoided creating unused popup actors.",
    problem:
      "Users could not scroll over Ubuntu Dock to switch workspaces inside the Overview windows view, even though the code comment specifically intended to allow it.",
    rootCause:
      "`onScrollEvent` ran an unconditional `if (Main.overview.visible) return false;`, blocking every overview state indiscriminately.",
    fixSteps: [
      "Checked `overviewControls._stateAdjustment.value === OverviewControls.ControlsState.WINDOW_PICKER` and `!overviewControls._searchController.searchActive` when overview is open.",
      "Moved `WorkspaceSwitcherPopup` creation inside `if (!Main.overview.visible)` so no unused actor is allocated during overview switching."
    ],
    verification:
      "Open PR #2818 fixing issue #2809. 2/2 CI green (`make`, `make _build`, ESLint 9, and GJS tests across desktop/overview states).",
    flow: [
      { label: "Overview Window Picker", detail: "User scrolls horizontally/vertically over Ubuntu Dock inside Overview." },
      { label: "Blanket Overview Block", detail: "`if (Main.overview.visible) return false;` blocked window picker alongside app grid." },
      { label: "WINDOW_PICKER Gate", detail: "Permits switching strictly in `WINDOW_PICKER` with search inactive; skips unused popup." },
      { label: "2/2 CI Green", detail: "Clean ESLint 9 + GJS tests across desktop, window picker, app grid, and search." }
    ]
  },

  // ── Curated Directory Listing (1) ─────────────────────────────────────────
  {
    id: "awesome-ricing-97",
    shortLabel: "awesome-ricing#97",
    repo: "fosslife/awesome-ricing",
    num: 97,
    url: "https://github.com/fosslife/awesome-ricing/pull/97",
    title: "Add Bordeaux GNOME to Colorschemes",
    category: "listing",
    statusBadge: "Merged · Listing",
    language: "Markdown",
    subsystem: "Curated Directory",
    diffStat: "+1 / -0",
    changedFiles: 1,
    date: "2026-12-09",
    files: [
      "readme.md"
    ],
    brief:
      "Added Bordeaux GNOME to the curated `fosslife/awesome-ricing` Colorschemes list following its WCAG-verified 3-variant design system and Rust GTK4 Studio release.",
    problem:
      "Provided discoverability for the open-source Bordeaux GNOME 46–49 burgundy desktop design system inside the community's primary ricing directory.",
    rootCause:
      "Single-line alphabetical directory addition under `## Colorschemes` referencing the verified release.",
    fixSteps: [
      "Added Bordeaux GNOME alphabetically under **Colorschemes** in `readme.md` linking to `hamza-gouda1/bordeaux-gnome`."
    ],
    verification:
      "Merged by @Sparkenstein (2026-12-09). Bordeaux GNOME is now at v0.4.9 with 399/399 WCAG 2.1 contrast checks.",
    flow: [
      { label: "Public Release", detail: "Bordeaux GNOME shipped 3 WCAG-verified variants + Rust GTK4 Studio." },
      { label: "Alphabetical Entry", detail: "Submitted clean 1-line addition under **Colorschemes**." },
      { label: "Maintainer Review", detail: "Reviewed and accepted by `@Sparkenstein`." },
      { label: "Featured Listing", detail: "Bordeaux GNOME listed in `fosslife/awesome-ricing`." }
    ]
  },
  {
    id: "proofline-230",
    shortLabel: "proofline#230",
    repo: "prooflinedev/cli",
    num: 230,
    url: "https://github.com/prooflinedev/cli/pull/230",
    title: "fix(credentials): keep Clerk renewals only when slot is unchanged",
    category: "open",
    statusBadge: "Open PR · Rust",
    language: "Rust",
    subsystem: "Credentials / Concurrency",
    diffStat: "+1058 / -29",
    changedFiles: 3,
    date: "2026-12-31",
    files: [
      "src/credentials.rs",
      "src/credentials/file.rs",
      "tests/clerk_renewal_race.rs"
    ],
    brief:
      "Prevented an in-flight Clerk token refresh from undoing a concurrent `logout`, overwriting a newer sign-in, or leaving corrupt/unsafe credential stores touched — using slot compare-and-swap in the keychain record and `flock`-locked conditional replacement on Unix credential files.",
    problem:
      "`renewed` previously persisted refreshed Clerk tokens unconditionally with `store_stored`. If another `proofline` process ran `logout`, a scoped login, or a newer Clerk sign-in while the refresh HTTP request was in flight, the stale renewal overwrote that change.",
    rootCause:
      "Although `Stores::change` re-read the origin record to protect sibling slots, the slot being renewed was never compared against the record the refresh started from — and neither the keychain path nor the Unix credential file checked whether the slot still held `before`.",
    fixSteps: [
      "Added `Stores::replace_if_unchanged` to update the keychain slot only when it still equals `before`, leaving corrupt records and changed slots untouched.",
      "Added `CredentialFile::write_if_unchanged` checking directory ownership before acquiring `directory.lock()`, skipping missing dirs/files without creating them, refusing corrupt or unsafe files untouched, and writing via atomic `0600` tempfile replacement only when the entry matches `before`.",
      "Added `store_renewed` and `adopt_current` to track the originating store (preventing fallback shadowing of a recovered keychain), keep `FileSwap` inside `#[cfg(unix)]` so Windows builds stay warning-free, and reuse the existing Clerk-refused rule on superseded writes."
    ],
    verification:
      "Open PR #230 fixing issue #193. Verified 4/5 new Linux `axum`+`oneshot` race tests fail on unmodified `main` and pass with the fix; `cargo fmt --check`, `cargo clippy --locked --all-targets -- -D warnings`, and `cargo test --locked` (706 passed, 0 failed, 2 ignored) pass locally. Upstream CI awaits maintainer approval.",
    flow: [
      { label: "In-Flight Refresh", detail: "CLI starts Clerk token refresh from an expired stored record `before`." },
      { label: "Concurrent Logout / Login", detail: "Another `proofline` process signs out or writes a newer credential while HTTP waits." },
      { label: "CAS + Directory Lock", detail: "Re-reads keychain record or `flock`-locked `credentials.json` (owner-checked first) and checks slot == `before`." },
      { label: "Newer State Kept", detail: "Writes only if unchanged; otherwise leaves newer state intact and adopts same-org unexpired tokens." }
    ]
  }
];
