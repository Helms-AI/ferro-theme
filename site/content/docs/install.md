# Install Ferro Theme

Add the package to a Ferro project with one command.

## Add it to a project

Run this in the folder that holds your `package.ferro`:

```sh
ferro pkg add github:Helms-AI/ferro-theme@v0.3.1 --name theme
```

The reply is `added theme (1 locked)`. `package.lock` records the exact version, so commit that file.

Keep `--name theme`. The package calls itself `theme`, and without the option Ferro stops with `package name mismatch`.

## Start a new project

```sh
ferro new glow && cd glow && ferro pkg add github:Helms-AI/ferro-theme@v0.3.1 --name theme
```

Then [write your first theme](first-theme).

## Get Ferro

You need Ferro 0.5.2. On a Mac with Apple silicon:

```sh
mkdir -p ~/.local/bin && curl -fsSL https://github.com/Helms-AI/ferro/releases/download/v0.5.2/ferro-v0.5.2-macos-arm64.tar.gz | tar -xz -C ~/.local/bin ferro ferro-pkg && ~/.local/bin/ferro --version
```

On Linux with an Intel or AMD processor:

```sh
mkdir -p ~/.local/bin && curl -fsSL https://github.com/Helms-AI/ferro/releases/download/v0.5.2/ferro-v0.5.2-linux-x86_64.tar.gz | tar -xz -C ~/.local/bin ferro ferro-pkg && ~/.local/bin/ferro --version
```

The last line of the reply is the version. If your shell can’t find `ferro` later, add `~/.local/bin` to your `PATH`.

## Do you need it?

Ferro UI and Ferro Charts already bring Ferro Theme with them. Add it yourself only if your own code calls it.

## Remove it

```sh
ferro pkg remove theme
```
