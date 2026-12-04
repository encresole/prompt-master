# prompt-master

A Claude Code mod that rewrites your draft prompt into a clearer, better structured one before you send it.

A `✨ Prompt Master` button appears above the prompt box. Write your draft, click the button, and the draft is replaced by an optimized version (same intent, same language, with objective, useful context, constraints and expected result). Read it, adjust it, then send it yourself. The command `/pm` does the same thing.

Each rewrite is one model call (the `sonnet` alias) and counts toward your session cost. Nothing is sent without your confirmation: the rewritten text only lands in the prompt box.

## Install

At the prompt of a terminal session:

```
/plugin install prompt-master --marketplace TON_VRAI_NOM_GITHUB/prompt-master
```

From a shell:

```
claude plugin install prompt-master --marketplace TON_VRAI_NOM_GITHUB/prompt-master
```

Answer `y` to add the marketplace, then pick a scope.

## License

MIT
