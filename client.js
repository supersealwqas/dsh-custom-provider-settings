window.__ModuleLoader__.load({
  id: 'dsh-custom-provider-settings',
  factory: (require) => {
    const module = { exports: {} }
    const exports = module.exports
    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })

    const React = require('react')
    const { createElement: h, useEffect, useState } = React
    const { createRoot } = require('react-dom/client')
    const primitives = require('@deepseek-ai/dsh-client-ui-primitives')
    const { Button, Tooltip } = primitives
    const IconPlus = primitives.IconPlusOutlineRegular ?? primitives.IconPlusOutline16
    const IconTrash = primitives.IconTrashOutlineRegular ?? primitives.IconTrashOutline16

    const LEVELS = ['off', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max']
    const GEMINI_API = 'google-generative-ai'
    const GEMINI_LEVELS = ['minimal', 'low', 'medium', 'high', 'xhigh']
    const DISCOVERY_PATH = '/dsh-custom-provider-settings/discover-models'
    const THINKING_FORMATS = [
      'openai', 'deepseek', 'openrouter', 'together', 'baseten', 'zai', 'qwen',
      'chat-template', 'qwen-chat-template', 'string-thinking', 'ant-ling',
    ]
    const DEVELOPER_ROLE_APIS = new Set([
      'openai-completions',
      'openai-responses',
      'azure-openai-responses',
      'openai-codex-responses',
    ])
    const USER_AGENT_PRESETS = [
      'claude-cli/2.1.161 (external, cli)',
      'claude-cli/2.1.161',
      'claude-code/1.0.0',
      'claude-code/0.1.0',
      'Kilo-Code/1.0',
    ]
    const HTTP_TOKEN = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/

    const zh = {
      noNamespace: '当前部署未提供 llm-pi-ai 设置。',
      noModels: '此 Provider 没有可编辑的自定义模型。',
      loadFailed: '读取失败',
      saved: '已保存',
      save: '保存',
      saving: '保存中...',
      headers: '请求头',
      globalHeaders: '全局模型请求头',
      globalHeadersDesc: '应用于所有模型 API 请求；自定义提供方的同名局部请求头优先。不填写时使用 Harness 默认值。',
      userAgent: 'User-Agent',
      userAgentPreset: '预设',
      harnessDefault: '使用 Harness 默认值',
      otherHeaders: '其他请求头',
      headerName: '名称',
      headerValue: '值',
      addHeader: '添加请求头',
      removeHeader: '删除请求头',
      modelSettings: '模型能力',
      defaultEffort: '默认等级',
      unspecified: '不指定',
      mode: '思考能力',
      inherit: '保持未声明',
      disabled: '明确不支持',
      custom: '自定义等级',
      commonPreset: '常用三档',
      fullPreset: '完整等级',
      wireValue: '传输值',
      noWireValue: '留空表示不发送',
      thinkingFormat: '思考参数格式',
      systemRole: '使用 system 角色发送系统提示词',
      systemRoleDesc: '通过 DSH 原生兼容配置，支持不接受 developer 角色的第三方接口。',
      autoDetect: '自动检测',
      inputCapability: '输入能力',
      inputInherit: '保持未声明',
      textOnly: '仅文本',
      textAndImage: '文本与图像',
      validationHeaderName: '请求头名称不合法。',
      validationHeaderValue: '请求头值不能包含换行。',
      validationHeaderDuplicate: '请求头名称不能重复。',
      validationUserAgentDuplicate: '其他请求头中不能再次填写 User-Agent。',
      validationNoLevel: '至少选择一个非 off 等级。',
      validationWire: '已启用等级必须填写传输值。',
      validationGemini: 'Gemini 仅支持 minimal、low、medium、high 和 xhigh，传输值必须与等级同名。请选择预设重新配置。',
      validationDefault: '默认等级必须被该 Provider 的全部模型支持。',
    }

    const en = {
      noNamespace: 'This deployment does not expose llm-pi-ai settings.',
      noModels: 'This provider has no editable custom models.',
      loadFailed: 'Failed to load',
      saved: 'Saved',
      save: 'Save',
      saving: 'Saving...',
      headers: 'Request headers',
      globalHeaders: 'Global model request headers',
      globalHeadersDesc: 'Applied to every model API request; matching custom-provider headers take precedence. Leave empty to use Harness defaults.',
      userAgent: 'User-Agent',
      userAgentPreset: 'Presets',
      harnessDefault: 'Use Harness default',
      otherHeaders: 'Other headers',
      headerName: 'Name',
      headerValue: 'Value',
      addHeader: 'Add header',
      removeHeader: 'Remove header',
      modelSettings: 'Model capabilities',
      defaultEffort: 'Default level',
      unspecified: 'Unspecified',
      mode: 'Reasoning capability',
      inherit: 'Leave undeclared',
      disabled: 'Explicitly unsupported',
      custom: 'Custom levels',
      commonPreset: 'Low / medium / high',
      fullPreset: 'All levels',
      wireValue: 'Wire value',
      noWireValue: 'Blank sends no value',
      thinkingFormat: 'Reasoning wire format',
      systemRole: 'Send system prompts with the system role',
      systemRoleDesc: 'Uses the native DSH compatibility setting for endpoints that reject the developer role.',
      autoDetect: 'Auto-detect',
      inputCapability: 'Input capability',
      inputInherit: 'Leave undeclared',
      textOnly: 'Text only',
      textAndImage: 'Text and images',
      validationHeaderName: 'Header name is invalid.',
      validationHeaderValue: 'Header values cannot contain line breaks.',
      validationHeaderDuplicate: 'Header names must be unique.',
      validationUserAgentDuplicate: 'Do not add User-Agent again under other headers.',
      validationNoLevel: 'Select at least one non-off level.',
      validationWire: 'Every enabled level needs a wire value.',
      validationGemini: 'Gemini accepts only minimal, low, medium, high and xhigh with matching wire values. Choose a preset to reset the mapping.',
      validationDefault: 'The default level must be supported by every model in this provider.',
    }

    function objectOf(value) {
      return value !== null && typeof value === 'object' && !Array.isArray(value) ? value : {}
    }

    function clone(value) {
      return value === undefined ? undefined : structuredClone(value)
    }

    function modelState(raw) {
      const model = clone(objectOf(raw))
      const configured = model.reasoningEfforts
      const input = Array.isArray(model.input) ? model.input : []
      let mode = 'inherit'
      let efforts = {}
      if (configured === false) {
        mode = 'disabled'
      } else if (configured !== null && typeof configured === 'object' && !Array.isArray(configured)) {
        mode = 'custom'
        efforts = Object.fromEntries(
          LEVELS.filter(level => Object.prototype.hasOwnProperty.call(configured, level))
            .map(level => [level, configured[level]]),
        )
      }
      return {
        id: typeof model.id === 'string' ? model.id : '',
        name: typeof model.name === 'string' && model.name.length > 0 ? model.name : undefined,
        raw: model,
        inputMode: input.includes('image') ? 'image' : input.includes('text') ? 'text' : 'inherit',
        mode,
        efforts,
      }
    }

    function headerState(raw) {
      const headers = objectOf(raw)
      let userAgent = ''
      const otherHeaders = new Map()
      for (const [name, value] of Object.entries(headers)) {
        if (typeof value !== 'string') continue
        const normalized = name.toLowerCase()
        if (normalized === 'user-agent') {
          userAgent = value
          continue
        }
        const previous = otherHeaders.get(normalized)
        otherHeaders.set(normalized, {
          id: previous?.id ?? `stored-header-${otherHeaders.size}`,
          name,
          value,
        })
      }
      return { userAgent, otherHeaders: [...otherHeaders.values()] }
    }

    function validateHeaderDraft(value) {
      if (typeof value.userAgent !== 'string' || /\r|\n/.test(value.userAgent)) {
        return { key: 'validationHeaderValue' }
      }
      const seen = new Set()
      for (const header of value.headers) {
        const name = header.name.trim()
        if (!HTTP_TOKEN.test(name)) return { key: 'validationHeaderName', header: name }
        if (/\r|\n/.test(header.value)) return { key: 'validationHeaderValue', header: name }
        const normalized = name.toLowerCase()
        if (normalized === 'user-agent') return { key: 'validationUserAgentDuplicate', header: name }
        if (seen.has(normalized)) return { key: 'validationHeaderDuplicate', header: name }
        seen.add(normalized)
      }
      return undefined
    }

    // Harness 0.4 also exposes standalone pi-ai profiles at the root of their own settings row.
    function profileAt(layer, path) {
      return objectOf(path.reduce((value, key) => value?.[key], layer))
    }

    function providerDraft(view, id, path = ['providers', id]) {
      const user = profileAt(view.user, path)
      const effective = profileAt(view.value, path)
      const rawModels = Array.isArray(user.models) ? user.models
        : Array.isArray(effective.models) ? effective.models : []
      const compat = { ...objectOf(effective.compat), ...objectOf(user.compat) }
      const { userAgent, otherHeaders } = headerState(user.headers)
      return {
        id,
        name: effective.displayName || id,
        api: effective.api ?? '',
        defaultEffort: user.reasoning ?? effective.reasoning ?? '',
        thinkingFormat: compat.thinkingFormat ?? '',
        systemRole: compat.supportsDeveloperRole === false,
        userAgent,
        headers: otherHeaders,
        models: rawModels.filter(model => typeof model?.id === 'string').map(modelState),
      }
    }

    function protocolLevels(api) {
      return api === GEMINI_API ? GEMINI_LEVELS : LEVELS
    }

    function supportedLevels(model, api) {
      if (model.mode !== 'custom') return []
      return protocolLevels(api).filter(level => Object.prototype.hasOwnProperty.call(model.efforts, level))
    }

    function commonLevels(provider) {
      if (provider.models.length === 0) return []
      let common = supportedLevels(provider.models[0], provider.api)
      for (const model of provider.models.slice(1)) {
        const current = new Set(supportedLevels(model, provider.api))
        common = common.filter(level => current.has(level))
      }
      return common
    }

    function validateProvider(provider) {
      const headerError = validateHeaderDraft(provider)
      if (headerError !== undefined) return headerError
      for (const model of provider.models) {
        if (!model.editedReasoning || model.mode !== 'custom') continue
        if (provider.api === GEMINI_API && Object.entries(model.efforts).some(([level, wire]) => (
          !GEMINI_LEVELS.includes(level) || wire !== level
        ))) return { model: model.id, key: 'validationGemini' }
        const selected = supportedLevels(model, provider.api)
        if (!selected.some(level => level !== 'off')) return { model: model.id, key: 'validationNoLevel' }
        for (const level of selected) {
          if (level === 'off') continue
          const wire = model.efforts[level]
          if (typeof wire !== 'string' || wire.trim().length === 0) {
            return { model: model.id, key: 'validationWire' }
          }
        }
      }
      if (provider.editedDefaultEffort && provider.defaultEffort && !commonLevels(provider).includes(provider.defaultEffort)) {
        return { key: 'validationDefault' }
      }
      return undefined
    }

    function buildHeaders(provider) {
      const entries = []
      if (provider.userAgent.length > 0) entries.push(['User-Agent', provider.userAgent])
      for (const header of provider.headers) entries.push([header.name.trim(), header.value])
      return Object.fromEntries(entries)
    }

    function messageOf(error) {
      return error instanceof Error ? error.message : String(error)
    }

    function patchModel(provider, modelId, update) {
      const next = {
        ...provider,
        models: provider.models.map(model => {
          if (model.id !== modelId) return model
          const updated = update(model)
          return {
            ...updated,
            editedInput: model.editedInput === true || updated.inputMode !== model.inputMode,
            editedReasoning: model.editedReasoning === true || updated.mode !== model.mode
              || JSON.stringify(updated.efforts) !== JSON.stringify(model.efforts),
          }
        }),
      }
      if (next.defaultEffort && next.models.some(model => model.editedReasoning)
        && !commonLevels(next).includes(next.defaultEffort)) {
        next.defaultEffort = ''
        next.editedDefaultEffort = true
      }
      return next
    }

    function UserAgentField({ value, t, disabled, onValueChange }) {
      const [preset, setPreset] = useState('')
      const choosePreset = event => {
        const next = event.target.value
        setPreset('')
        if (next !== '') onValueChange(next)
      }
      return h('label', { className: 'dsh-mrs-field' },
        h('span', null, t('userAgent')),
        h('div', { className: 'dsh-mrs-user-agent-controls' },
          h('input', {
            type: 'text', value, placeholder: t('harnessDefault'),
            disabled, onChange: event => onValueChange(event.target.value),
          }),
          h('select', {
            value: preset, disabled,
            'aria-label': t('userAgentPreset'),
            onChange: choosePreset,
          },
          h('option', { value: '' }, t('userAgentPreset')),
          USER_AGENT_PRESETS.map(item => h('option', { value: item, key: item }, item))),
        ),
      )
    }

    function HeaderEditor({ provider, t, writable, busy, updateProvider }) {
      const updateHeaders = headers => updateProvider(provider.id, current => ({ ...current, headers, editedHeaders: true }))
      return h('section', { className: 'dsh-mrs-band' },
        h('h4', null, t('headers')),
        h(UserAgentField, {
          value: provider.userAgent,
          t,
          disabled: !writable || busy,
          onValueChange: value => updateProvider(provider.id, current => ({
            ...current, userAgent: value, editedHeaders: true,
          })),
        }),
        h('div', { className: 'dsh-mrs-subhead' },
          h('span', null, t('otherHeaders')),
          h(Button, {
            variant: 'outline', size: 'sm',
            icon: h(IconPlus, { size: 14 }),
            disabled: !writable || busy,
            onClick: () => updateHeaders([
              ...provider.headers,
              { id: crypto.randomUUID(), name: '', value: '' },
            ]),
          }, t('addHeader'))),
        provider.headers.length === 0 ? null : h('div', { className: 'dsh-mrs-header-list' },
          provider.headers.map(header => h('div', { className: 'dsh-mrs-header-row', key: header.id },
            h('input', {
              type: 'text', value: header.name, placeholder: t('headerName'),
              'aria-label': t('headerName'), disabled: !writable || busy,
              onChange: event => updateHeaders(provider.headers.map(item => item.id === header.id
                ? { ...item, name: event.target.value } : item)),
            }),
            h('input', {
              type: 'text', value: header.value, placeholder: t('headerValue'),
              'aria-label': t('headerValue'), disabled: !writable || busy,
              onChange: event => updateHeaders(provider.headers.map(item => item.id === header.id
                ? { ...item, value: event.target.value } : item)),
            }),
            h(Tooltip, { label: t('removeHeader'), side: 'top' },
              h(Button, {
                variant: 'toolbar', size: 'sm', 'aria-label': t('removeHeader'),
                disabled: !writable || busy,
                onClick: () => updateHeaders(provider.headers.filter(item => item.id !== header.id)),
              }, h(IconTrash, { size: 16 })))))))
    }

    function GlobalHeaderEditor({ initial, t, writable, busy, save }) {
      const [draft, setDraft] = useState(initial)
      const initialSignature = JSON.stringify(initial)
      useEffect(() => setDraft(initial), [initialSignature])
      const updateHeaders = headers => setDraft(current => ({ ...current, headers }))
      const error = validateHeaderDraft(draft)
      const detail = error === undefined
        ? ''
        : `${error.header ?? ''}${error.header ? ': ' : ''}${t(error.key)}`
      const rows = draft.headers.map(header => h('div', { className: 'dsh-mrs-header-row', key: header.id },
        h('input', {
          type: 'text', value: header.name, placeholder: t('headerName'),
          'aria-label': t('headerName'), disabled: !writable || busy,
          onChange: event => updateHeaders(draft.headers.map(item => item.id === header.id
            ? { ...item, name: event.target.value } : item)),
        }),
        h('input', {
          type: 'text', value: header.value, placeholder: t('headerValue'),
          'aria-label': t('headerValue'), disabled: !writable || busy,
          onChange: event => updateHeaders(draft.headers.map(item => item.id === header.id
            ? { ...item, value: event.target.value } : item)),
        }),
        h(Tooltip, { label: t('removeHeader'), side: 'top' },
          h(Button, {
            variant: 'toolbar', size: 'sm', 'aria-label': t('removeHeader'),
            disabled: !writable || busy,
            onClick: () => updateHeaders(draft.headers.filter(item => item.id !== header.id)),
          }, h(IconTrash, { size: 16 }))),
      ))
      return h('section', { className: 'dsh-mrs-band dsh-mrs-global' },
        h('h4', null, t('globalHeaders')),
        h('p', { className: 'dsh-mrs-muted' }, t('globalHeadersDesc')),
        h(UserAgentField, {
          value: draft.userAgent,
          t,
          disabled: !writable || busy,
          onValueChange: value => setDraft(current => ({ ...current, userAgent: value })),
        }),
        h('div', { className: 'dsh-mrs-subhead' },
          h('span', null, t('otherHeaders')),
          h(Button, {
            variant: 'outline', size: 'sm', icon: h(IconPlus, { size: 14 }),
            disabled: !writable || busy,
            onClick: () => updateHeaders([
              ...draft.headers, { id: crypto.randomUUID(), name: '', value: '' },
            ]),
          }, t('addHeader'))),
        rows.length === 0 ? null : h('div', { className: 'dsh-mrs-header-list' }, rows),
        detail ? h('p', { className: 'dsh-mrs-error', role: 'alert' }, detail) : null,
        h('div', { className: 'dsh-mrs-actions' },
          h(Button, {
            variant: 'primary', size: 'sm', disabled: !writable || busy || error !== undefined,
            onClick: () => void save(draft),
          }, busy ? t('saving') : t('save'))))
    }

    function globalHeaderDraft(value) {
      const { userAgent, otherHeaders } = headerState(objectOf(value).globalHeaders)
      return { userAgent, headers: otherHeaders }
    }

    function buildGlobalHeaders(draft) {
      return buildHeaders({ userAgent: draft.userAgent, headers: draft.headers })
    }

    function ModelEditor({ provider, model, t, writable, busy, updateProvider }) {
      const levels = protocolLevels(provider.api)
      const selected = new Set(supportedLevels(model, provider.api))
      const updateModel = update => updateProvider(provider.id, current => patchModel(current, model.id, update))
      const setPreset = efforts => updateModel(item => ({ ...item, mode: 'custom', efforts }))
      return h('div', { className: 'dsh-mrs-model' },
        h('div', { className: 'dsh-mrs-model-head' },
          h('div', null,
            h('strong', null, model.name || model.id),
            model.name && model.name !== model.id ? h('code', null, model.id) : null),
          h('div', { className: 'dsh-mrs-model-controls' },
            h('label', { className: 'dsh-mrs-mode' },
              h('span', null, t('inputCapability')),
              h('select', {
                value: model.inputMode,
                disabled: !writable || busy,
                onChange: event => updateModel(item => ({ ...item, inputMode: event.target.value })),
              },
              h('option', { value: 'inherit' }, t('inputInherit')),
              h('option', { value: 'text' }, t('textOnly')),
              h('option', { value: 'image' }, t('textAndImage')))),
            h('label', { className: 'dsh-mrs-mode' },
              h('span', null, t('mode')),
              h('select', {
                value: model.mode,
                disabled: !writable || busy,
                onChange: event => updateModel((item) => {
                  const mode = event.target.value
                  return {
                    ...item,
                    mode,
                    efforts: mode === 'custom' && Object.keys(item.efforts).length === 0
                      ? { low: 'low', medium: 'medium', high: 'high' }
                      : item.efforts,
                  }
                }),
              },
              h('option', { value: 'inherit' }, t('inherit')),
              h('option', { value: 'disabled' }, t('disabled')),
              h('option', { value: 'custom' }, t('custom')))))),
        model.mode !== 'custom' ? null : h(React.Fragment, null,
          h('div', { className: 'dsh-mrs-presets' },
            h(Button, {
              variant: 'outline', size: 'sm', disabled: !writable || busy,
              onClick: () => setPreset({ low: 'low', medium: 'medium', high: 'high' }),
            }, t('commonPreset')),
            h(Button, {
              variant: 'outline', size: 'sm', disabled: !writable || busy,
              onClick: () => setPreset(Object.fromEntries(levels.filter(level => level !== 'off').map(level => [level, level]))),
            }, t('fullPreset'))),
          h('div', { className: 'dsh-mrs-levels' },
            levels.map(level => h('div', {
              className: `dsh-mrs-level${selected.has(level) ? ' dsh-mrs-level-active' : ''}`,
              key: level,
            },
            h('label', { className: 'dsh-mrs-check' },
              h('input', {
                type: 'checkbox', checked: selected.has(level), disabled: !writable || busy,
                onChange: event => updateModel((item) => {
                  const efforts = { ...item.efforts }
                  if (event.target.checked) efforts[level] = level === 'off' ? null : level
                  else delete efforts[level]
                  return { ...item, efforts }
                }),
              }),
              h('span', null, level)),
            selected.has(level) ? h('label', { className: 'dsh-mrs-wire' },
              h('span', null, t('wireValue')),
              h('input', {
                type: 'text', value: model.efforts[level] ?? '',
                placeholder: level === 'off' ? t('noWireValue') : level,
                disabled: !writable || busy || provider.api === GEMINI_API,
                onChange: event => updateModel(item => ({
                  ...item, efforts: { ...item.efforts, [level]: event.target.value },
                })),
              })) : null)))))
    }

    function ModelSettingsEditor({ provider, t, writable, busy, updateProvider }) {
      const common = commonLevels(provider)
      return h('section', { className: 'dsh-mrs-band' },
        h('h4', null, t('modelSettings')),
        provider.models.length === 0
          ? h('p', { className: 'dsh-mrs-empty-inline' }, t('noModels'))
          : h(React.Fragment, null,
            h('div', { className: 'dsh-mrs-route-fields' },
              h('label', { className: 'dsh-mrs-field' },
                h('span', null, t('defaultEffort')),
                h('select', {
                  value: provider.defaultEffort,
                  disabled: !writable || busy,
                  onChange: event => updateProvider(provider.id, current => ({
                    ...current, defaultEffort: event.target.value, editedDefaultEffort: true,
                  })),
                },
                h('option', { value: '' }, t('unspecified')),
                common.map(level => h('option', { value: level, key: level }, level)))),
              provider.api === 'openai-completions'
                ? h('label', { className: 'dsh-mrs-field' },
                    h('span', null, t('thinkingFormat')),
                    h('select', {
                      value: provider.thinkingFormat,
                      disabled: !writable || busy,
                      onChange: event => updateProvider(provider.id, current => ({
                        ...current, thinkingFormat: event.target.value, editedThinkingFormat: true,
                      })),
                    },
                    h('option', { value: '' }, t('autoDetect')),
                    THINKING_FORMATS.map(format => h('option', { value: format, key: format }, format))))
                : null),
            DEVELOPER_ROLE_APIS.has(provider.api)
              ? h('label', { className: 'dsh-mrs-compat-check' },
                  h('input', {
                    type: 'checkbox', checked: provider.systemRole === true,
                    disabled: !writable || busy,
                    onChange: event => updateProvider(provider.id, current => ({
                      ...current, systemRole: event.target.checked, editedSystemRole: true,
                    })),
                  }),
                  h('span', null,
                    h('strong', null, t('systemRole')),
                    h('small', null, t('systemRoleDesc'))))
              : null,
            h('div', { className: 'dsh-mrs-models' }, provider.models.map(model => h(ModelEditor, {
              key: model.id, provider, model, t, writable, busy, updateProvider,
            })))))
    }

    const CUSTOM_SUMMARIES = new Set(['Customized settings', '自定义设置'])

    const labels = {
      titles: ['Models', '模型'],
      tags: ['Custom', '自定义'],
      create: ['Create provider', '创建提供商', '创建提供方'],
      edit: ['Apply', '保存'],
      cancel: ['Cancel', '取消'],
      add: ['Add model', '添加模型'],
      id: ['Model ID', '模型 ID'],
      name: ['Display name', '显示名称'],
      options: ['Model options', '模型选项'],
      route: ['Provider ID'],
      api: ['API protocol', 'API 协议'],
      url: ['Base URL', 'API 地址'],
    }

    function rowIndex(element, labels) {
      const match = /^(.+?)\s+(\d+)$/.exec(element.getAttribute('aria-label') ?? '')
      return match && labels.includes(match[1]) ? Number(match[2]) - 1 : undefined
    }

    function exactText(root, expected, selector = 'span,code,strong') {
      return [...root.querySelectorAll(selector)].some(node => node.textContent.trim() === expected)
    }

    function field(root, selector, labels) {
      return [...root.querySelectorAll(selector)].find(node => labels.includes(node.getAttribute('aria-label')))
    }

    function formValue(root, selector, labels) {
      const control = field(root, selector, labels)
      return control === undefined ? '' : String(control.value ?? '')
    }

    function formModels(root, previous) {
      const current = previous ?? []
      const modelName = (scope, index) => formValue(scope, 'input[aria-label]',
        labels.name.map(label => `${label} ${index + 1}`)) || undefined
      // Harness 0.3 renders model rows as collapsible entries that exist in the
      // DOM even while folded (no Model ID input is rendered until expanded).
      const optionRows = [...root.querySelectorAll('button[aria-label]')]
        .map((button) => {
          const index = rowIndex(button, labels.options)
          return index === undefined ? undefined : { button, index }
        })
        .filter(Boolean)
        .sort((a, b) => a.index - b.index)

      const descriptors = optionRows.length > 0
        ? optionRows.map(({ button, index }) => {
          let rowRoot = button.parentElement
          for (let depth = 0; rowRoot != null && depth < 4 && rowRoot.getAttribute('data-row-key') === null; depth += 1) {
            rowRoot = rowRoot.parentElement
          }
          const scope = rowRoot ?? button.parentElement ?? root
          const idInput = [...scope.querySelectorAll('input[aria-label]')]
            .find(input => rowIndex(input, labels.id) === index)
          if (idInput !== undefined) {
            return { id: String(idInput.value ?? ''), index, name: modelName(scope, index) }
          }
          // Folded row: previousElementSibling of the options button is the summary div.
          const summary = button.previousElementSibling
            ?? [...(button.parentElement?.children ?? [])].find(node => String(node.tagName).toLowerCase() === 'div')
          const spans = summary === undefined || summary === null ? [] : [...summary.querySelectorAll('span')]
          const idSpan = spans[0]
          const id = idSpan !== undefined && idSpan.getAttribute('data-unnamed') !== null
            ? '' : String(idSpan?.textContent ?? '').trim()
          const name = spans[1] === undefined ? undefined : String(spans[1].textContent ?? '').trim() || undefined
          return { id, name, index }
        })
        : [...root.querySelectorAll('input[aria-label]')]
          .map((input) => {
            const index = rowIndex(input, labels.id)
            if (index === undefined) return undefined
            return { index, id: String(input.value ?? ''), name: modelName(root, index) }
          })
          .filter(Boolean)
          .sort((a, b) => a.index - b.index)

      if (descriptors.length === 0) {
        const hasModelList = root.querySelectorAll('[data-row-key]').length > 0
          || [...root.querySelectorAll('button')].some(node => labels.add.includes(node.textContent.trim()))
        return hasModelList ? [] : current
      }

      const ids = new Set(descriptors.map(({ id }) => id))
      return descriptors.map(({ id, name, index }) => {
        // Deleting/reordering a row must not move another model's edits onto
        // it. The positional fallback only follows a renamed model.
        const before = current.find(model => model.id === id)
          ?? (current[index] && !ids.has(current[index].id) ? current[index] : undefined)
          ?? modelState({ id: '' })
        const raw = { ...before.raw, id }
        if (name === undefined) delete raw.name
        else raw.name = name
        return { ...before, id, name, raw }
      })
    }

    function syncFormProvider(provider, record) {
      const route = record.kind === 'new'
        ? formValue(record.form, 'input', labels.route).trim()
        : record.entry.provider
      const name = formValue(record.form, 'input', labels.name)
        || (record.kind === 'new' ? route : record.entry.displayName)
      const api = formValue(record.form, 'select', labels.api) || provider.api
      return {
        ...provider,
        id: route,
        name,
        api,
        models: formModels(record.form, provider.models),
      }
    }

    function formProviderSignature(record) {
      const provider = syncFormProvider(record.draft ?? record.initial, record)
      return JSON.stringify([
        provider.id,
        provider.name,
        provider.api,
        provider.models.map(model => [model.id, model.name ?? '']),
      ])
    }

    function installFormSync(record, update) {
      let signature
      const sync = () => {
        const next = formProviderSignature(record)
        if (next === signature) return
        signature = next
        update()
      }
      const observer = new MutationObserver(sync)
      record.form.addEventListener('input', sync)
      record.form.addEventListener('change', sync)
      observer.observe(record.form, { childList: true, subtree: true })
      sync()
      return () => {
        observer.disconnect()
        record.form.removeEventListener('input', sync)
        record.form.removeEventListener('change', sync)
      }
    }

    function mergeModelSettings(rawModels, configured) {
      const byId = new Map(configured.map(model => [model.id, model]))
      return rawModels.map((raw) => {
        const model = objectOf(raw)
        const state = byId.get(typeof model.id === 'string' ? model.id : '')
        if (state === undefined) return clone(model)
        const next = clone(model)
        // Native Harness controls now edit these fields too. Only an explicit
        // edit here may replace the value the native form just saved.
        if (state.editedInput) {
          if (state.inputMode === 'inherit') delete next.input
          else if (state.inputMode === 'text') next.input = ['text']
          else next.input = ['text', 'image']
        }
        if (state.editedReasoning) {
          if (state.mode === 'inherit') delete next.reasoningEfforts
          else if (state.mode === 'disabled') next.reasoningEfforts = false
          else {
            next.reasoningEfforts = Object.fromEntries(
              LEVELS.filter(level => Object.prototype.hasOwnProperty.call(state.efforts, level))
                .map(level => [level, level === 'off' && (state.efforts[level] === '' || state.efforts[level] === null)
                  ? null : String(state.efforts[level]).trim()]),
            )
          }
        }
        return next
      })
    }

    function extensionOps(provider, profile, root = ['providers', provider.id]) {
      const ops = []
      if (provider.editedHeaders) {
        const headers = buildHeaders(provider)
        ops.push(Object.keys(headers).length === 0
          ? { op: 'unset', path: [...root, 'headers'] }
          : { op: 'set', path: [...root, 'headers'], value: headers })
      }
      const rawModels = Array.isArray(profile.models) ? profile.models : []
      if (rawModels.length > 0) {
        if (provider.models.some(model => model.editedInput || model.editedReasoning)) {
          ops.push({ op: 'set', path: [...root, 'models'], value: mergeModelSettings(rawModels, provider.models) })
        }
        if (provider.editedDefaultEffort) {
          ops.push(provider.defaultEffort
            ? { op: 'set', path: [...root, 'reasoning'], value: provider.defaultEffort }
            : { op: 'unset', path: [...root, 'reasoning'] })
        }
      }
      if (provider.editedThinkingFormat && provider.api === 'openai-completions') {
        ops.push(provider.thinkingFormat
          ? { op: 'set', path: [...root, 'compat', 'thinkingFormat'], value: provider.thinkingFormat }
          : { op: 'unset', path: [...root, 'compat', 'thinkingFormat'] })
      }
      if (provider.editedSystemRole && DEVELOPER_ROLE_APIS.has(provider.api)) {
        ops.push(provider.systemRole === true
          ? { op: 'set', path: [...root, 'compat', 'supportsDeveloperRole'], value: false }
          : { op: 'unset', path: [...root, 'compat', 'supportsDeveloperRole'] })
      }
      return ops
    }

    function InlineExtension({ record, t }) {
      const [provider, setProvider] = useState(record.initial)
      const [failure, setFailure] = useState('')
      useEffect(() => {
        record.draft = provider
        record.setFailure = setFailure
        return () => { record.setFailure = () => {} }
      }, [provider, record])
      useEffect(() => {
        return installFormSync(record, () => {
          setProvider(current => syncFormProvider(current, record))
        })
      }, [record])
      const updateProvider = (_providerId, update) => {
        record.dirty = true
        setFailure('')
        setProvider(current => update(current))
      }
      const validation = validateProvider(provider)
      const detail = validation === undefined
        ? ''
        : `${validation.header ?? validation.model ?? ''}${validation.header || validation.model ? ': ' : ''}${t(validation.key)}`
      return h('div', { className: 'dsh-mrs-inline' },
        h(HeaderEditor, { provider, t, writable: record.writable, busy: record.pending, updateProvider }),
        h(ModelSettingsEditor, { provider, t, writable: record.writable, busy: record.pending, updateProvider }),
        detail ? h('p', { className: 'dsh-mrs-error', role: 'alert' }, detail) : null,
        failure ? h('p', { className: 'dsh-mrs-error', role: 'alert' }, failure) : null)
    }

    function actionForm(start, labels) {
      let current = start
      for (let depth = 0; current !== null && depth < 8; depth += 1, current = current.parentElement) {
        if ([...current.querySelectorAll('button')].some(button => labels.includes(button.textContent.trim()))) return current
      }
      return undefined
    }

    function waitForDetach(node, button, signal) {
      if (!node.isConnected) return Promise.resolve(false)
      return new Promise((resolve) => {
        let settled = false
        let sawBusy = false
        const idleLabel = button?.textContent.trim() ?? ''
        const finish = (value) => {
          if (settled) return
          settled = true
          observer.disconnect()
          signal.removeEventListener('abort', cancel)
          clearTimeout(timeout)
          resolve(value)
        }
        const cancel = () => finish(false)
        signal.addEventListener('abort', cancel)
        const check = () => {
          if (!node.isConnected) { finish(true); return }
          // Native cards swap Apply/Create for a busy label while saving and
          // restore it in place if the native save is refused.
          if (button === undefined) return
          const label = button.textContent.trim()
          if (label !== idleLabel) sawBusy = true
          else if (sawBusy) finish(false)
        }
        const observer = new MutationObserver(check)
        observer.observe(document.body, { childList: true, subtree: true, characterData: true })
        const timeout = setTimeout(() => finish(false), 20_000)
        timeout.unref?.()
      })
    }

    function createInlineManager({ api, remote, connection, t }) {
      const mounts = new Map()
      let declared = []
      let namespaces = new Map()
      let globalNamespace
      let writable = false
      let observer
      let scheduled = false
      let disposed = false
      let toast
      let toastTimer
      let globalPoint
      let globalRoot
      let globalBusy = false

      const showToast = (text, failed = false) => {
        if (toast === undefined) {
          toast = document.createElement('div')
          toast.className = 'dsh-mrs-toast'
          toast.setAttribute('role', 'status')
          document.body.appendChild(toast)
        }
        toast.classList.toggle('dsh-mrs-toast-error', failed)
        toast.textContent = text
        clearTimeout(toastTimer)
        toastTimer = setTimeout(() => { toast?.remove(); toast = undefined }, 5000)
      }

      const initialProvider = (kind, entry, form) => {
        if (kind === 'existing') {
          return providerDraft(namespaces.get(entry.settingsNs), entry.provider, entry.settingsPath)
        }
        return syncFormProvider({
          id: '', name: '', api: '', defaultEffort: '', thinkingFormat: '', systemRole: false,
          userAgent: '', headers: [], models: [],
        }, { kind, entry, form })
      }

      const mount = (target) => {
        if (mounts.has(target.mount)) return
        target.mount.dataset.dshCustomProviderSettings = 'mounted'
        const initial = initialProvider(target.kind, target.entry, target.form)
        const record = {
          ...target,
          initial,
          draft: initial,
          writable,
          dirty: false,
          pending: false,
          setFailure: () => {},
        }
        record.root = createRoot(target.mount)
        mounts.set(target.mount, record)
        record.root.render(h(InlineExtension, { record, t }))
      }

      const customEntryFor = (row) => {
        const head = row.firstElementChild
        const identity = head?.querySelector('span') ? head : row
        if (![...identity.querySelectorAll('span')].some(node => labels.tags.includes(node.textContent.trim()))) return undefined
        const route = declared.find(entry => exactText(identity, entry.provider))
        if (route !== undefined) return route
        const matches = declared.filter(entry => exactText(identity, entry.displayName))
        return matches.length === 1 ? matches[0] : undefined
      }

      const scan = () => {
        scheduled = false
        if (disposed) return
        const live = new Set()
        const handledForms = new Set()
        if (globalNamespace !== undefined) {
          const title = [...document.querySelectorAll('h2')]
            .find(node => labels.titles.includes(node.textContent.trim()))
          let list = title?.parentElement?.querySelector('ul') ?? undefined
          let host = title?.parentElement?.parentElement
          for (let depth = 0; list == null && host != null && host !== document.body && depth < 4; depth += 1, host = host.parentElement) {
            list = host.querySelector('ul') ?? undefined
          }
          if (list !== undefined && list !== null) {
            let point = list.querySelector('[data-dsh-custom-provider-settings-global]')
            if (point === null) {
              point = document.createElement('li')
              point.dataset.dshCustomProviderSettingsGlobal = 'point'
              point.className = 'dsh-mrs-global-card'
              list.insertBefore(point, list.firstElementChild)
            }
            if (globalPoint !== point) {
              globalRoot?.unmount()
              globalPoint = point
              globalRoot = createRoot(point)
            }
            globalRoot.render(h(GlobalHeaderEditor, {
              initial: globalHeaderDraft(globalNamespace.value),
              t,
              writable,
              busy: globalBusy,
              save: saveGlobal,
            }))
            live.add(point)
          }
        }
        if (!namespaces.has('llm-pi-ai')) {
          if (globalPoint !== undefined && !live.has(globalPoint)) {
            globalRoot?.unmount()
            globalRoot = undefined
            globalPoint = undefined
          }
          return
        }
        for (const summary of document.querySelectorAll('details > summary')) {
          if (!CUSTOM_SUMMARIES.has(summary.textContent.trim())) continue
          const details = summary.parentElement
          const row = details?.closest('li')
          if (details === null || row === null) continue
          const entry = customEntryFor(row)
          if (entry === undefined) continue
          const form = actionForm(details, labels.edit)
          const body = summary.nextElementSibling
          if (form === undefined || body === null) continue
          let point = body.querySelector('[data-dsh-custom-provider-settings]')
          if (point === null) {
            point = document.createElement('div')
            point.dataset.dshCustomProviderSettings = 'point'
            const catalog = body.querySelector('section[aria-label]')
            body.insertBefore(point, catalog)
          }
          live.add(point)
          handledForms.add(form)
          mount({ kind: 'existing', entry, form, mount: point })
        }
        // Harness 0.3+ opens ProviderEditor directly inside the provider's <li>,
        // with no <details> wrapper and a sticky button footer instead of a form.
        for (const button of document.querySelectorAll('button')) {
          if (!labels.edit.includes(button.textContent.trim())) continue
          let editorRoot = button.parentElement
          for (let depth = 0; editorRoot != null && depth < 10
            && String(editorRoot.parentElement?.tagName).toLowerCase() !== 'li'; depth += 1) {
            editorRoot = editorRoot.parentElement
          }
          if (editorRoot == null || String(editorRoot.parentElement?.tagName).toLowerCase() !== 'li') continue
          if (handledForms.has(editorRoot)) continue
          const entry = customEntryFor(editorRoot.parentElement)
          if (entry === undefined) continue
          let point = editorRoot.querySelector('[data-dsh-custom-provider-settings]')
          if (point === null) {
            point = document.createElement('div')
            point.dataset.dshCustomProviderSettings = 'point'
            const footer = button.parentElement?.parentElement
            if (footer != null && footer.parentElement === editorRoot) editorRoot.insertBefore(point, footer)
            else editorRoot.appendChild(point)
          }
          live.add(point)
          mount({ kind: 'existing', entry, form: editorRoot, mount: point })
        }
        const routeInput = document.querySelector('input[placeholder="acme-gateway"]')
        if (routeInput !== null) {
          const form = actionForm(routeInput, labels.create)
          if (form !== undefined && !handledForms.has(form)) {
            let point = form.querySelector('[data-dsh-custom-provider-settings]')
            if (point === null) {
              point = document.createElement('div')
              point.dataset.dshCustomProviderSettings = 'point'
              const createButton = [...form.querySelectorAll('button')]
                .find(node => labels.create.includes(node.textContent.trim()))
              const footer = createButton?.parentElement?.parentElement
              if (footer != null && footer.parentElement === form) form.insertBefore(point, footer)
              else form.insertBefore(point, form.querySelector('section[aria-label]') ?? null)
            }
            live.add(point)
            handledForms.add(form)
            mount({
              kind: 'new',
              entry: { provider: '', displayName: '', declared: true },
              form,
              mount: point,
            })
          }
        }
        for (const [point, record] of mounts) {
          // The native footer temporarily changes its label during a write.
          // Keep the same React tree and draft if Harness restores the button.
          if ((live.has(point) || record.pending) && point.isConnected) {
            record.writable = writable
            continue
          }
          mounts.delete(point)
          record.root.unmount()
        }
      }

      const scheduleScan = () => {
        if (scheduled || disposed) return
        scheduled = true
        queueMicrotask(scan)
      }

      const targetLlm = remote?.llm ?? api?.llm

      const listProviders = async () => {
        if (typeof remote?.llm?.listConfigurableProviders === 'function') {
          const res = await remote.llm.listConfigurableProviders()
          return res.ok ? res.value : []
        }
        if (typeof api?.llm?.providers === 'function') {
          const res = await api.llm.providers({})
          return res.result?.ok ? (res.result.value.providers || []) : []
        }
        return []
      }

      const describeSettings = async () => {
        if (typeof remote?.settings?.describe === 'function') {
          const res = await remote.settings.describe()
          if (res.ok) return { ok: true, value: res.value }
          return { ok: false, error: res.error }
        }
        if (typeof api?.settings?.describe === 'function') {
          const res = await api.settings.describe({})
          if (res.result?.ok) return { ok: true, value: res.result.value }
          return { ok: false, error: res.result?.error ?? { message: 'describe failed' } }
        }
        return { ok: false, error: { message: t('noNamespace') } }
      }

      const mutateSettings = async (ns, ops, expectedRevision) => {
        if (typeof remote?.settings?.mutate === 'function') {
          const res = await remote.settings.mutate(ns, ops, expectedRevision)
          if (res.ok) return { ok: true, value: res.value }
          return { ok: false, error: res.error }
        }
        if (typeof api?.settings?.mutate === 'function') {
          const res = await api.settings.mutate({ ns, ops, expectedRevision })
          if (res.result?.ok) return { ok: true, value: res.result.value }
          return { ok: false, error: res.result?.error ?? { message: 'mutate failed' } }
        }
        return { ok: false, error: { message: 'settings mutate unavailable' } }
      }

      const refresh = async () => {
        try {
          const [providersList, settingsRes] = await Promise.all([
            listProviders(),
            describeSettings(),
          ])
          if (!settingsRes.ok || !settingsRes.value) return
          namespaces = new Map(settingsRes.value.namespaces.map(view => [view.ns, view]))
          declared = (Array.isArray(providersList) ? providersList : []).filter(entry => (
            entry.declared === true && namespaces.has(entry.settingsNs)
            && (entry.settingsNs === 'llm-pi-ai'
              ? entry.settingsPath === undefined || (entry.settingsPath.length === 2
                && entry.settingsPath[0] === 'providers' && entry.settingsPath[1] === entry.provider)
              : Array.isArray(entry.settingsPath) && entry.settingsPath.length === 0)
          ))
          globalNamespace = namespaces.get('dsh-custom-provider-settings')
          writable = settingsRes.value.writable
          scheduleScan()
        } catch {
          // The official Models page owns load failures; this plugin stays out of its error surface.
        }
      }

      const saveGlobal = async (draft) => {
        globalBusy = true
        scheduleScan()
        try {
          for (let attempt = 0; attempt < 3; attempt += 1) {
            const described = await describeSettings()
            if (!described.ok) throw new Error(described.error?.message || 'describe failed')
            const view = described.value.namespaces.find(entry => (
              entry.ns === 'dsh-custom-provider-settings'
            ))
            if (view === undefined) throw new Error(t('noNamespace'))
            const headers = buildGlobalHeaders(draft)
            const response = await mutateSettings(
              'dsh-custom-provider-settings',
              Object.keys(headers).length === 0
                ? [{ op: 'unset', path: ['globalHeaders'] }]
                : [{ op: 'set', path: ['globalHeaders'], value: headers }],
              view.revision,
            )
            if (response.ok) {
              showToast(t('saved'))
              await refresh()
              return
            }
            const errCode = response.error?.code
            if ((errCode !== 'settings-conflict' && errCode !== 'settings/conflict') || attempt === 2) {
              throw new Error(response.error?.message || 'save failed')
            }
          }
        } catch (error) {
          showToast(`${t('loadFailed')}: ${messageOf(error)}`, true)
        } finally {
          globalBusy = false
          scheduleScan()
        }
      }

      const persist = async (provider, entry) => {
        const ns = entry.settingsNs ?? 'llm-pi-ai'
        const path = entry.settingsPath ?? ['providers', provider.id]
        for (let attempt = 0; attempt < 3; attempt += 1) {
          try {
            const described = await describeSettings()
            if (!described.ok) throw new Error(described.error?.message || 'describe failed')
            const view = described.value.namespaces.find(item => item.ns === ns)
            if (view === undefined) throw new Error(t('noNamespace'))
            const profile = { ...profileAt(view.value, path), ...profileAt(view.user, path) }
            if (Object.keys(profile).length === 0) throw new Error(`${provider.id}: ${t('noModels')}`)
            const ops = extensionOps(provider, profile, path)
            if (ops.length === 0) return
            const response = await mutateSettings(ns, ops, view.revision)
            if (response.ok) {
              showToast(`${t('saved')}: ${provider.name || provider.id}`)
              void refresh()
              return
            }
            const errCode = response.error?.code
            if ((errCode !== 'settings-conflict' && errCode !== 'settings/conflict') || attempt === 2) {
              throw new Error(response.error?.message || 'save failed')
            }
          } catch (error) {
            if (attempt === 2) showToast(`${t('loadFailed')}: ${messageOf(error)}`, true)
          }
        }
      }

      const onSubmit = (event) => {
        const button = event.target.closest?.('button')
        if (button == null) return
        const record = [...mounts.values()].find(candidate => candidate.form.contains(button))
        if (record === undefined || !record.dirty) return
        const label = button.textContent.trim()
        // A locally refused save may leave the idle label unchanged. Cancel or
        // a retry must retire that attempt before the card can be detached.
        if (labels.cancel.includes(label)) record.attempt?.abort()
        if (!labels.edit.includes(label) && !labels.create.includes(label)) return
        record.attempt?.abort()
        record.pending = false
        record.draft = syncFormProvider(record.draft, record)
        const validation = validateProvider(record.draft)
        if (validation !== undefined) {
          const detail = `${validation.header ?? validation.model ?? ''}${validation.header || validation.model ? ': ' : ''}${t(validation.key)}`
          event.preventDefault()
          event.stopImmediatePropagation()
          record.setFailure(detail)
          return
        }
        if (record.draft.id.length === 0) return
        record.pending = true
        const attempt = record.attempt = new AbortController()
        record.setFailure('')
        const form = record.form
        const provider = clone(record.draft)
        void waitForDetach(form, button, attempt.signal).then((closed) => {
          if (record.attempt !== attempt) return
          record.attempt = undefined
          record.pending = false
          if (closed && !disposed) void persist(provider, record.entry)
        })
      }

      const originalDiscoverModels = targetLlm?.discoverModels
      const discoveryDescriptor = targetLlm === undefined ? undefined
        : Object.getOwnPropertyDescriptor(targetLlm, 'discoverModels')
      const discoverModels = async function discoverModelsWithDraftHeaders(original, receiver, args) {
        let settingsNs
        let payload
        const isNewSignature = typeof args[0] === 'string'
        if (isNewSignature) {
          settingsNs = args[0]
          payload = args[1] || {}
        } else {
          settingsNs = args[0]?.settingsNs
          payload = args[0] || {}
        }

        if (settingsNs !== 'llm-pi-ai' || typeof original !== 'function') {
          return original?.apply(receiver, args)
        }
        let record
        if (typeof payload.provider === 'string') {
          record = [...mounts.values()].find(candidate => (
            candidate.kind === 'existing' && candidate.entry.provider === payload.provider
          ))
        } else {
          record = [...mounts.values()].find(candidate => candidate.kind === 'new' && candidate.form.isConnected)
        }
        if (record === undefined) return original.apply(receiver, args)
        record.draft = syncFormProvider(record.draft, record)
        const headers = buildHeaders(record.draft)
        try {
          const request = {
            provider: record.draft.id,
            baseURL: payload.baseURL ?? formValue(record.form, 'input', labels.url),
            api: payload.api ?? record.draft.api,
            ...payload.apiKey === undefined ? {} : { apiKey: payload.apiKey },
            headers,
          }
          let models
          if (typeof connection?.rpc?.call === 'function') {
            const response = await connection.rpc.call('/api', 'customProviderSettings/discoverModels',
              { args: { request } }, isNewSignature ? args[2] : undefined)
            if (!response.ok) throw new Error(response.error?.message || 'model discovery failed')
            models = Array.isArray(response.value) ? response.value : []
          } else {
            const response = await fetch(DISCOVERY_PATH, {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify(request),
              ...isNewSignature && args[2] !== undefined ? { signal: args[2] } : {},
            })
            const body = await response.json()
            if (!response.ok) throw new Error(typeof body.error === 'string' ? body.error : 'model discovery failed')
            models = Array.isArray(body.models) ? body.models : []
          }
          return isNewSignature
            ? { ok: true, value: models }
            : { result: { ok: true, value: { models } } }
        } catch (error) {
          const message = messageOf(error)
          return isNewSignature
            ? { ok: false, error: { code: 'model-discovery-failed', message } }
            : { result: { ok: false, error: { code: 'model-discovery-failed', message } } }
        }
      }

      // Remote methods are getter-only and bind each reader's Cordis context.
      // Keep that getter behavior instead of assigning a stale bound function.
      const getDiscoverModels = function () {
        const original = discoveryDescriptor?.get
          ? discoveryDescriptor.get.call(this) : originalDiscoverModels
        const receiver = this
        return (...args) => discoverModels(original, receiver, args)
      }

      return {
        start() {
          observer = new MutationObserver(scheduleScan)
          observer.observe(document.body, { childList: true, subtree: true })
          document.addEventListener('click', onSubmit, true)
          if (targetLlm && typeof targetLlm.discoverModels === 'function') {
            try {
              Object.defineProperty(targetLlm, 'discoverModels', {
                configurable: true,
                enumerable: discoveryDescriptor?.enumerable ?? true,
                get: getDiscoverModels,
              })
            } catch {
              // Non-configurable Remote proxies still serve settings UI and use
              // the Host-side discovery bridge for saved headers.
            }
          }
          const disposeSettings = remote?.$on?.('settings/document-updated', (ns) => {
            if (ns === 'llm-pi-ai' || ns === 'dsh-custom-provider-settings'
              || declared.some(entry => entry.settingsNs === ns)) void refresh()
          })
          const disposeDirectory = remote?.$on?.('llm/adapters-updated', refresh)
          void refresh()
          scheduleScan()
          return () => {
            disposed = true
            observer.disconnect()
            document.removeEventListener('click', onSubmit, true)
            disposeSettings?.()
            disposeDirectory?.()
            if (targetLlm && Object.getOwnPropertyDescriptor(targetLlm, 'discoverModels')?.get === getDiscoverModels) {
              if (discoveryDescriptor === undefined) delete targetLlm.discoverModels
              else Object.defineProperty(targetLlm, 'discoverModels', discoveryDescriptor)
            }
            for (const record of mounts.values()) {
              record.attempt?.abort()
              record.root.unmount()
            }
            mounts.clear()
            globalRoot?.unmount()
            globalRoot = undefined
            globalPoint = undefined
            clearTimeout(toastTimer)
            toast?.remove()
          }
        },
      }
    }

    const style = document.createElement('style')
    style.textContent = `
      .dsh-mrs-band{display:flex;flex-direction:column;gap:10px}
      .dsh-mrs-band h4{margin:0;font-size:13px;line-height:20px;font-weight:600}
      .dsh-mrs-subhead{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
      .dsh-mrs-field,.dsh-mrs-mode,.dsh-mrs-wire{display:flex;flex-direction:column;gap:5px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}
      .dsh-mrs-field input,.dsh-mrs-field select,.dsh-mrs-mode select,.dsh-mrs-wire input,.dsh-mrs-header-row input{box-sizing:border-box;width:100%;height:32px;padding:0 10px;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;letter-spacing:0}
      .dsh-mrs-field input:focus,.dsh-mrs-field select:focus,.dsh-mrs-mode select:focus,.dsh-mrs-wire input:focus,.dsh-mrs-header-row input:focus{outline:none;border-color:var(--dsw-alias-brand-primary)}
      .dsh-mrs-user-agent-controls{display:grid;grid-template-columns:minmax(0,1fr) minmax(105px,auto);gap:6px}
      .dsh-mrs-user-agent-controls select{max-width:180px}
      .dsh-mrs-header-list{display:flex;flex-direction:column;gap:6px}
      .dsh-mrs-header-row{display:grid;grid-template-columns:minmax(130px,.7fr) minmax(180px,1.3fr) 32px;gap:6px;align-items:center}
      .dsh-mrs-route-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px}
      .dsh-mrs-compat-check{display:flex;align-items:flex-start;gap:8px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}
      .dsh-mrs-compat-check input{margin:2px 0 0;accent-color:var(--dsw-alias-brand-primary)}
      .dsh-mrs-compat-check span{display:flex;flex-direction:column;gap:2px}
      .dsh-mrs-compat-check strong{font-size:12px;line-height:18px;font-weight:500;color:var(--dsw-alias-label-primary)}
      .dsh-mrs-compat-check small{font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary)}
      .dsh-mrs-models{display:flex;flex-direction:column;border-top:1px solid var(--dsw-alias-border-l2)}
      .dsh-mrs-model{padding:12px 0;border-bottom:1px solid var(--dsw-alias-border-l2);display:flex;flex-direction:column;gap:10px}
      .dsh-mrs-model-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
      .dsh-mrs-model-head>div:first-child{display:flex;align-items:baseline;gap:8px;min-width:0;flex-wrap:wrap}
      .dsh-mrs-model strong{font-size:13px;line-height:20px;font-weight:500}
      .dsh-mrs-model code{font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary);overflow-wrap:anywhere}
      .dsh-mrs-model-controls{display:flex;justify-content:flex-end;gap:8px;flex:1;flex-wrap:wrap}
      .dsh-mrs-mode{width:min(190px,100%)}
      .dsh-mrs-presets{display:flex;gap:6px;flex-wrap:wrap}
      .dsh-mrs-levels{display:grid;grid-template-columns:repeat(auto-fit,minmax(126px,1fr));gap:6px}
      .dsh-mrs-level{min-height:34px;padding:6px 8px;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;display:flex;flex-direction:column;gap:6px}
      .dsh-mrs-level-active{border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-interactive-bg-hover)}
      .dsh-mrs-check{display:flex;align-items:center;gap:7px;font-size:12px;line-height:18px;font-weight:500}
      .dsh-mrs-check input{margin:0;accent-color:var(--dsw-alias-brand-primary)}
      .dsh-mrs-wire input{height:28px;font-family:var(--ds-font-family-code);font-size:12px}
      .dsh-mrs-actions{display:flex;justify-content:flex-end;padding-top:2px}
      .dsh-mrs-error,.dsh-mrs-muted,.dsh-mrs-empty-inline{margin:0;font-size:12px;line-height:18px}
      .dsh-mrs-error{color:var(--dsw-alias-state-error-primary)}
      .dsh-mrs-muted,.dsh-mrs-empty-inline{color:var(--dsw-alias-label-tertiary)}
      .dsh-mrs-inline{container-name:dsh-mrs;container-type:inline-size;display:flex;flex-direction:column;gap:16px;margin:14px 0;padding:14px 0;border-top:1px solid var(--dsw-alias-border-l2);border-bottom:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary)}
      .dsh-mrs-global-card{list-style:none;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;padding:14px 16px;background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-primary)}
      .dsh-mrs-global{container-name:dsh-mrs;container-type:inline-size;max-width:820px}
      .dsh-mrs-toast{position:fixed;z-index:10000;right:20px;bottom:20px;max-width:min(420px,calc(100vw - 40px));padding:10px 14px;border:1px solid var(--dsw-alias-state-success-primary);border-radius:6px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);box-shadow:0 8px 24px rgba(0,0,0,.18);font-size:13px;line-height:20px}
      .dsh-mrs-toast-error{border-color:var(--dsw-alias-state-error-primary)}
      @container dsh-mrs (max-width:620px){.dsh-mrs-model-head{flex-direction:column}.dsh-mrs-model-controls{width:100%;justify-content:flex-start}.dsh-mrs-mode{width:100%}.dsh-mrs-levels{grid-template-columns:repeat(2,minmax(0,1fr))}.dsh-mrs-header-row{grid-template-columns:1fr 32px}.dsh-mrs-header-row input:nth-child(2){grid-column:1/2}.dsh-mrs-header-row button{grid-column:2;grid-row:1/3}}
    `
    style.dataset.plugin = 'dsh-custom-provider-settings'
    document.head.appendChild(style)

    const inject = ['locale', 'connection', 'remote', 'remote.llm', 'remote.settings']
    function apply(ctx) {
      ctx.effect(() => ctx.locale.register('settings.modelRequest', { zh, en }), 'model-request-settings: locale')
      const connection = ctx.get?.('connection') ?? ctx.connection
      const remote = ctx.remote ?? ctx.get?.('remote')
      const t = ctx.locale.bind('settings.modelRequest')
      const manager = createInlineManager({ api: connection?.api, remote, connection, t })
      ctx.effect(() => manager.start(), 'model-request-settings: models form integration')
    }

    exports.apply = apply
    exports.inject = inject
    exports.__test = {
      HeaderEditor,
      ModelEditor,
      GlobalHeaderEditor,
      createInlineManager,
      patchModel,
      buildHeaders,
      commonLevels,
      modelState,
      extensionOps,
      formProviderSignature,
      installFormSync,
      mergeModelSettings,
      providerDraft,
      syncFormProvider,
      supportedLevels,
      validateProvider,
      globalHeaderDraft,
      buildGlobalHeaders,
      userAgentPresets: USER_AGENT_PRESETS,
    }
    return module.exports
  },
})
