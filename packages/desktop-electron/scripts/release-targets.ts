import { PAWWORK_UPDATE_CHANNEL } from "../src/main/app-identity.ts"

// One statement of what a PawWork release ships. Every script that names a
// release asset, an updater metadata file, a download-manifest key, or a
// per-target CI artifact derives it from here. Before, the verifier, the
// auto-publisher, the R2 mirror and the metadata finalizer each restated a
// different slice of the same matrix, and build.yml restated it a fifth time.
export const RELEASE_TARGETS = [
  {
    os: "mac",
    arch: "arm64",
    installerExt: "dmg",
    updaterExt: "zip",
    metadata: `${PAWWORK_UPDATE_CHANNEL}-mac.yml`,
    // Rust-triple names, because that is what the CI artifacts are keyed by.
    metadataArtifact: "latest-yml-aarch64-apple-darwin",
    manifestKey: "macArm64",
    blockmap: true,
  },
  {
    os: "mac",
    arch: "x64",
    installerExt: "dmg",
    updaterExt: "zip",
    metadata: `${PAWWORK_UPDATE_CHANNEL}-mac.yml`,
    metadataArtifact: "latest-yml-x86_64-apple-darwin",
    manifestKey: "macX64",
    blockmap: true,
  },
  {
    os: "win",
    arch: "x64",
    installerExt: "exe",
    updaterExt: "exe",
    metadata: `${PAWWORK_UPDATE_CHANNEL}.yml`,
    metadataArtifact: "latest-yml-x86_64-pc-windows-msvc",
    manifestKey: "winX64",
    blockmap: true,
  },
  {
    os: "linux",
    arch: "arm64",
    installerExt: "deb",
    updaterExt: "deb",
    // app-builder-lib appends `-${arch}` to the Linux update-info file for
    // every non-x64 arch, and electron-updater derives the same name
    // client-side, so the feed is `latest-<channel>-linux-arm64.yml`.
    metadata: `${PAWWORK_UPDATE_CHANNEL}-linux-arm64.yml`,
    metadataArtifact: "latest-yml-aarch64-unknown-linux-gnu",
    manifestKey: "linuxArm64",
    // electron-builder emits no .blockmap for deb packages.
    blockmap: false,
  },
] as const

export type ReleaseTarget = (typeof RELEASE_TARGETS)[number]
export type MetadataFile = ReleaseTarget["metadata"]

export const METADATA_FILES: MetadataFile[] = [...new Set(RELEASE_TARGETS.map((target) => target.metadata))]

export function releaseAssetName(target: { os: string; arch: string }, version: string, ext: string) {
  return `pawwork-${target.os}-${target.arch}-${version}.${ext}`
}

export function releaseTarget(os: string, arch: string): ReleaseTarget {
  const target = RELEASE_TARGETS.find((entry) => entry.os === os && entry.arch === arch)
  if (!target) throw new Error(`unsupported release target: ${os}-${arch}`)
  return target
}
