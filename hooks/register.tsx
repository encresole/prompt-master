import type { Register } from 'claude-code'

const SYSTEM = `Tu es Prompt Master. Réécris le brouillon de prompt de l'utilisateur en un prompt meilleur et optimisé pour un agent de code (Claude Code).
Règles :
- Garde l'intention exacte et la langue du brouillon. N'invente aucun fait, fichier ni exigence.
- Rends-le clair, précis et actionnable : objectif, contexte utile, contraintes, critère de fin attendu.
- Reste concis : pas de remplissage, pas de politesse inutile.
- Réponds UNIQUEMENT avec le prompt réécrit, sans introduction, sans guillemets, sans bloc de code.`

let isBusy = false

async function improve($: any): Promise<string> {
  if (isBusy) return 'Prompt Master déjà en cours.'
  const { text } = await $.prompt.read()
  if (text.trim() === '') return 'Prompt Master : écris d’abord un brouillon.'

  isBusy = true
  $.ui.status('Prompt Master : réécriture…')
  try {
    const r = await $.model.complete({ model: 'sonnet', system: SYSTEM, prompt: text, maxTokens: 2048 })
    if (!r.isAnswered) return `Prompt Master : échec (${r.reason}).`
    const f = await $.prompt.fill({ text: r.text.trim(), mode: 'replace' })
    return f.isFilled ? 'Prompt Master : prompt optimisé, relis puis envoie.' : 'Prompt Master : impossible d’écrire dans la zone.'
  } finally {
    isBusy = false
    $.ui.status(undefined)
  }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'pm', description: 'Prompt Master : optimise le brouillon du prompt' })
    return next(e)
  })

  on('command.run', { name: 'pm' }, async ($, e, next) => {
    return { text: await improve($) }
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) return next(e)
    const { Box, Button } = $.ui.resolve(e)
    return (
      <Box>
        <Button key="pm" label="✨ Prompt Master" onPress={async () => $.ui.toast(await improve($))} />
      </Box>
    )
  })
}
