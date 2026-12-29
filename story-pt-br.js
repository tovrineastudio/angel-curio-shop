'use strict';
/* Brazilian Portuguese (Português do Brasil) narrative, codex, guide, opening, event,
 * and ending scripts for O Gabinete de Curiosidades do Anjo (天使の珍品商).
 */
(function (root) {
  const CODEX_RARITY_LABELS_PT_BR = ['Comum', 'Regular', 'Curioso', 'Raro', 'Lendário'];

  const CODEX_MANUSCRIPT_PT_BR = {
    dust: {
      category: 'Vestígio Celestial',
      description: [
        'Pó finíssimo e suavemente luminoso que, segundo dizem, desprende-se das asas angelicais.',
        'Por séculos foi vendido como ingrediente de elixires para aguçar o talento, embora nenhum registro confiável comprove tal virtude.',
        'Por ser uma das curiosidades celestiais mais comuns, costuma ser o primeiro espécime examinado por avaliadores iniciantes.'
      ],
      memo: 'Se talento se ganhasse polvilhando pózinho, os exames dos Céus seriam completamente inúteis.',
      acquisition: ['Mercado Negro Terrestre', 'Mascate Asa-Caída', 'Sem expansão de loja']
    },
    tear: {
      category: 'Elixir Celestial',
      description: [
        'Líquido de brilho tênue que afirmam ser destilado de lágrimas de anjo.',
        'A tradição diz que desperta lembranças esquecidas; antigas crônicas contam que basta uma gota para sonhar com tempos distantes.',
        'Contudo, nunca se esclareceu se isso vem da essência do líquido ou da mera sugestão de quem o bebe.'
      ],
      memo: 'Se anjos choram? Claro que sim — desde que o motivo esteja realmente à altura.',
      acquisition: ['Mercado Negro Terrestre', 'Mascate Asa-Caída', 'Sem expansão de loja']
    },
    feather: {
      category: 'Relíquia Anatômica',
      description: [
        'Uma única pena que teria caído da asa de um anjo.',
        'Sua haste pálida guarda um brilho sereno que, conforme o ângulo da luz, ganha reflexos dourados.',
        'Muito cobiçada por nobres e colecionadores como amuleto de sorte, embora anotações antigas falem de penas sem dono que soluçam de madrugada.'
      ],
      memo: 'Bela pena, não é? Embora eu não possa garantir que o antigo dono fosse metade tão belo.',
      acquisition: ['Mercado Negro Terrestre', 'Mascate Asa-Caída', 'No evento N03, registra-se avaliada ao inspecioná-la (Grau B+) na opção B', 'Sem expansão de loja']
    },
    blood: {
      category: 'Elixir Celestial',
      description: [
        'Líquido carmesim de brilho sutil oferecido como sangue preservado de anjo.',
        'Durante séculos foi anunciado como ingrediente de panaceia, mas seu real valor medicinal segue contestado.',
        'Alguns exemplares não coagulam nem após anos guardados — prova celestial para devotos, mas céticos suspeitam de imitações alquímicas.'
      ],
      memo: 'Panaceia, é? No instante em que um mercador diz "remédio para tudo", é hora de desconfiar.',
      acquisition: ['Mercado Negro Terrestre', 'Mascate Asa-Caída', 'Sem expansão de loja']
    },
    bone: {
      category: 'Relíquia Anatômica',
      description: [
        'Osso de formato singular que, segundo a crença, sustentava a asa de um anjo.',
        'Sua curvatura não existe em nenhuma criatura terrestre e inspirou oficinas antigas no desenho de peças rituais e adornos.',
        'Autenticá-lo exige conferir não só o contorno, mas também a tênue resposta luminosa de sua superfície.'
      ],
      memo: 'Um osso que carregava o peso das asas. Discreto na aparência, mas muito mais trabalhador do que parece.',
      acquisition: ['Mercado Negro Terrestre', 'Mascate Asa-Caída', 'Sem expansão de loja']
    },
    voice: {
      category: 'Fenômeno Selado',
      description: [
        'Curiosidade que aprisiona a voz de um anjo dentro de um frasco de vidro.',
        'Ao aproximar o ouvido, percebe-se uma melodia suave ou algo parecido com um sussurro.',
        'Os relatos divergem se seria um hino de bênção, uma prece ou um pedido de socorro.',
        'Não há nenhum registro confiável do que aconteceria se a tampa fosse aberta.'
      ],
      memo: 'Enfiar uma voz dentro de uma garrafa é um método bem grosseiro. Poderiam pensar um pouco no trabalho de quem avalia.',
      acquisition: ['Mercado Negro Terrestre', 'Mascate Asa-Caída', 'Leilão Clandestino', 'Requer Prateleiras Extras']
    },
    halo_shard: {
      category: 'Relíquia Sagrada',
      description: [
        'Fragmento entre metal e cristal que teria pertencido a uma auréola suspensa sobre a fronte de um anjo.',
        'Sua superfície preserva antiga Escrita Celestial que raríssimos mortais conseguem decifrar com exatidão.',
        'Há quem diga que a auréola indicava a patente angelical, mas uma única lasca jamais basta para identificar seu portador.',
        'Peças que ainda irradiam luz mesmo partidas são disputadas a peso de ouro por colecionadores.'
      ],
      memo: 'Quebrada ou não, uma auréola continua sendo uma auréola. Quanta superficialidade achar que só o intacto tem valor.',
      acquisition: ['Mercado Negro Terrestre', 'Mascate Asa-Caída', 'Leilão Clandestino', 'Requer Prateleiras Extras', 'Avaliar requer Códice Celestial']
    },
    oil: {
      category: 'Elixir Celestial',
      description: [
        'Óleo perfumado de suposta origem celestial, dotado de brilho suave e aroma adocicado.',
        'Basta pingar uma gota num tecido para que o perfume delicado permaneça por horas.',
        'Em ritos antigos era usado para bênçãos e purificações, mas sua fórmula exata se perdeu no tempo.',
        'Os frascos costumam exibir ourivesaria refinada; muitos clientes valorizam tanto o recipiente quanto o bálsamo.'
      ],
      memo: 'Aroma agradável, sem dúvida. Mas não sou iniciante a ponto de deixar um perfume turvar minha avaliação.',
      acquisition: ['Mercado Negro Terrestre', 'Mascate Asa-Caída', 'Leilão Clandestino', 'Requer Prateleiras Extras']
    },
    eye: {
      category: 'Relíquia Selada',
      description: [
        'Globo ocular atribuído a um anjo, guardado num recipiente de vidro sob selos rigorosos.',
        'Sua íris azul profunda reflete a luz com um brilho inquietantemente vivo.',
        'Diz a lenda que ele continua observando ao redor mesmo sem o dono, e não faltam clientes afirmando sentir seu olhar.',
        'Romper o selo é desaconselhado; avaliá-lo exige equipamento especializado e cautela extrema.'
      ],
      memo: '...Está me encarando fixamente. Ótimo: que a peça observe bem como trabalha uma mestra avaliadora.',
      acquisition: ['Leilão Clandestino', 'Contrabando Celestial', 'Requer Vitrine com Tranca', 'Avaliar requer Mesa de Selagem', 'No evento S04, registra-se ao reforçar o selo e avaliá-lo na opção A']
    },
    silver_bone: {
      category: 'Relíquia Anatômica',
      description: [
        'Espécime primoroso de osso alar que reluz com um brilho branco-prateado.',
        'Ao contrário dos ossos comuns, conforme a luz parece metal cuidadosamente polido.',
        'Registros antigos o atribuíam a anjos de alta hierarquia, embora faltem provas conclusivas.',
        'Exemplares bem preservados são raros e apreciados tanto pela beleza escultural quanto pela procedência.'
      ],
      memo: 'Belos até o último osso. Talvez os anjos não sejam completamente desprovidos de virtudes.',
      acquisition: ['Leilão Clandestino', 'Contrabando Celestial', 'Requer Vitrine com Tranca']
    },
    memory: {
      category: 'Meio de Memória',
      description: [
        'Cristal de notável transparência que seria um fragmento solidificado de memória celestial.',
        'Contra a luz, por vezes surgem em seu interior contornos de paisagens ou figuras.',
        'Estudiosos ainda debatem se são lembranças reais ou projeções da imaginação de quem olha.',
        'Certos exemplares trazem Escrita Celestial nas facetas, exigindo decifração especializada.'
      ],
      memo: 'Até memórias virando mercadoria... o comércio terrestre não conhece limites. Mas ouro nenhum compraria as minhas.',
      acquisition: ['Leilão Clandestino', 'Contrabando Celestial', 'Requer Vitrine com Tranca', 'Avaliar requer Códice Celestial', 'No evento S05, registra-se ao comprá-lo avaliado (Grau A) na opção A']
    },
    core: {
      category: 'Relíquia Proibida',
      description: [
        'Núcleo de brilho sombrio que, segundo rumores, foi retirado do interior de um anjo caído.',
        'Camadas de selos recobrem sua superfície, mas testemunhas afirmam que reage diferente conforme quem se aproxima.',
        'Não se sabe se era um órgão vital ou um cristal formado no exato instante da queda.',
        'Temido tanto nos Céus quanto na Terra, exige guarda rígida tanto pelo perigo quanto pela raridade.'
      ],
      memo: 'O coração de um caído? Abominado lá em cima, sem dúvida... mas os Céus não têm o monopólio de decidir o que tem valor.',
      acquisition: ['Contrabando Celestial', 'Requer Cofre Subterrâneo', 'Avaliar requer Mesa de Selagem']
    },
    ark: {
      category: 'Relíquia Sagrada',
      description: [
        'Pequeno relicário ricamente ornamentado, usado em antigas cerimônias celestiais.',
        'Rumores garantem que guarda um segredo transcendental, mas nenhum registro confiável confirma que alguém o tenha aberto.',
        'Forjado com materiais raríssimos e filigrana magistral, vale uma fortuna como obra de arte independentemente do conteúdo.'
      ],
      memo: 'Sem valor porque não sabemos o que há dentro? Pelo contrário: o mistério em si vale preço de rei.',
      acquisition: ['Contrabando Celestial', 'Requer Cofre Subterrâneo', 'Avaliar requer Mesa de Selagem']
    },
    halo: {
      category: 'Relíquia Primordial',
      description: [
        'Relíquia lendária que conserva um formato de auréola mais antigo do que qualquer modelo conhecido.',
        'Seu aro entrelaça complexa Escrita Celestial e adornos sobrepostos que ainda hoje resistem à decifração completa.',
        'Dizem que outrora a auréola definia tanto a patente quanto a função nos Céus.',
        'Sendo autêntica, poderia revelar como os próprios Céus mediam o valor de todas as coisas.'
      ],
      memo: 'Uma auréola não decide o valor de nada. Quem tem olho para julgar é quem define o verdadeiro preço.',
      acquisition: ['Contrabando Celestial', 'Requer Cofre Subterrâneo', 'Avaliar requer Códice Celestial']
    },
    ear: {
      category: 'Relíquia Anatômica',
      description: [
        'Espécime de orelha lisa como porcelana branca, supostamente cortada de um anjo.',
        'Conta-se que nos Céus os anjos escutam tanto preces quanto confissões de culpas inconfessáveis.',
        'Por isso, a superstição afirma que ela ainda guarda os segredos que ouviu.',
        'Nenhum relato sério registra som algum; a avaliação depende do contorno delicado e da conservação.'
      ],
      memo: 'Uma orelha que ouviu segredos demais? Que pena. No comércio, saber fingir que não ouviu nada é essencial.',
      acquisition: ['Mercado Negro Terrestre', 'Mascate Asa-Caída', 'Sem expansão de loja']
    },
    nose: {
      category: 'Relíquia Anatômica',
      description: [
        'Pequeno espécime preservado centrado na ponte nasal, atribuído ao rosto de um anjo.',
        'Raríssimos exemplares exalam um perfume leve que lembra flores ou ervas silvestres.',
        'Antigos diários mercantis afirmam que anjos farejavam pecados e mentiras, sem nenhuma prova.',
        'Há muitas falsificações perfumadas; é preciso examinar com rigor o corte e os sinais de conservação.'
      ],
      memo: 'Um nariz que fareja mentiras? Se fosse verdade, metade dos mercadores da Terra iria à falência amanhã mesmo.',
      acquisition: ['Mercado Negro Terrestre', 'Mascate Asa-Caída', 'Sem expansão de loja']
    },
    little_finger: {
      category: 'Relíquia Anatômica',
      description: [
        'Dedo mindinho de um anjo preservado no gesto delicado de uma prece.',
        'Suas articulações esguias diferem da anatomia mortal, e peças ligadas à devoção conservam um brilho sutil.',
        'Outrora a nobreza os guardava em estojos cravejados de joias como talismãs de família.',
        'Não existe, porém, qualquer indício em avaliação de que realmente atenda preces.'
      ],
      memo: 'Um milagre com um único mindinho? Seria bem prático... embora a etiqueta de preço raramente seja modesta.',
      acquisition: ['Mercado Negro Terrestre', 'Sem expansão de loja']
    },
    golden_hair: {
      category: 'Relíquia Capilar',
      description: [
        'Mecha atada que reluz como fio de ouro, supostamente cortada de um anjo.',
        'Cada fio é finíssimo e varia do dourado intenso à prata pálida conforme a luz incide.',
        'A tradição diz que outrora era proibido trazer à Terra cabelos cortados nos Céus.',
        'Seja como for, artesãos disputam mechas uniformes e brilhantes para joias e bordados.'
      ],
      memo: 'Até o cabelo virando mercadoria... anjos não têm um segundo de paz. E nem pense em encostar no meu.',
      acquisition: ['Mascate Asa-Caída', 'Sem expansão de loja']
    },
    nail: {
      category: 'Tecido Sacro',
      description: [
        'Lâmina translúcida de unha que afirmam aparada da ponta dos dedos de um anjo.',
        'Mesmo lascas finíssimas mantêm leve brilho e revelam delicados veios luminosos ao inclinar.',
        'Crônicas antigas falam do costume de guardar aparas como prova de que um anjo pisou na Terra.',
        'Ao contrário de relíquias de dedos inteiros, avaliam-se transparência, integridade e gravações microscópicas.'
      ],
      memo: 'Sagrado até a ponta das unhas — que título pomposo esse de "anjo". Outra história é valer o que pedem.',
      acquisition: ['Mercado Negro Terrestre', 'Mascate Asa-Caída', 'Sem expansão de loja']
    },
    tongue: {
      category: 'Relíquia Selada',
      description: [
        'Língua preservada atribuída a um anjo que outrora proferia palavras de bênção.',
        'Dentro do pesado frasco, finas marcas em sua superfície cintilam de tempos em tempos.',
        'Diferente da voz em frasco, esta peça reivindica ser o próprio órgão da fala.',
        'Sussurra o folclore que o anjo privado da língua nunca mais abençoa, sem qualquer prova disso.'
      ],
      memo: 'Então até o silêncio tem preço. Se me poupar de ouvir bobagens, não parece um mau negócio.',
      acquisition: ['Mascate Asa-Caída', 'Leilão Clandestino', 'Requer Prateleiras Extras']
    },
    teeth: {
      category: 'Tecido Sacro',
      description: [
        'Conjunto de dentes atribuídos a um anjo, dispostos com esmero sobre uma base ornamental.',
        'Destacam-se pelo esmalte liso como porcelana e contornos sutis distintos da dentição humana.',
        'Como dizem que anjos não precisam de alimento mortal, sábios debatem sem fim para que serviam.',
        'O desgaste e os traços de cada peça permitem especular características do portador original.'
      ],
      memo: 'Curioso seres que nunca comem terem dentes. Bem, lá nos Céus havia vários rostos que eu morderia com gosto.',
      acquisition: ['Leilão Clandestino', 'Requer Prateleiras Extras']
    },
    skin: {
      category: 'Relíquia Dérmica',
      description: [
        'Faixa fina de pele preservada que garantem ter sido obtida de um anjo.',
        'Ao aproximá-la de uma lamparina, surgem padrões tênues desconhecidos pela biologia terrestre.',
        'Velhos tratados juram que a pele angelical não cria cicatrizes, mas os espécimes exibem cortes nítidos.',
        'Essa contradição segue alimentando debates sobre autenticidade e anatomia celestial.'
      ],
      memo: 'Pele que não cicatriza... com marcas de corte impecáveis. Lendas têm a mania de só lembrar o que convém.',
      acquisition: ['Leilão Clandestino', 'Requer Prateleiras Extras']
    },
    spinal_cord: {
      category: 'Relíquia Neural',
      description: [
        'Esguio espécime nervoso que, segundo relatos, foi extraído da coluna vertebral de um anjo.',
        'Diferente de ossos e esqueletos, é tido como o tecido que transmitia o movimento corporal.',
        'Alguns relatos afirmam que quem toca o frasco sente o peso fantasma de asas nas próprias costas.',
        'Ignora-se se o fenômeno vem do tecido em si ou do selo.',
        'Pela origem sombria, até colecionadores experientes hesitam em manuseá-lo.'
      ],
      memo: 'Não bastavam só os ossos para mover aquelas asas... Por que minhas costas estão formigando se eu nem encostei no frasco?',
      acquisition: ['Leilão Clandestino', 'Contrabando Celestial', 'Requer Vitrine com Tranca']
    },
    trapped_soul: {
      category: 'Relíquia Espiritual',
      description: [
        'Recipiente selado extraordinariamente raro que, segundo rumores, aprisiona a própria alma de um anjo.',
        'Em seu interior flutua uma luz pálida sem forma fixa que às vezes esboça a silhueta de uma figura.',
        'Enquanto o Cristal de Memória guarda fragmentos de lembranças, esta peça alega conter o ser inteiro.',
        'A avaliação terrestre não tem meio algum de provar o que é uma alma ou se resta consciência ali dentro.',
        'Cobiçada como símbolo máximo de um comércio capaz de colocar dono até no que vem dos Céus.'
      ],
      memo: 'Botar preço até numa alma... que audácia a dos mercadores terrestres. Mas eu jamais entreguei ao comprador o direito de decidir seu valor.',
      acquisition: ['Contrabando Celestial', 'Requer Cofre Subterrâneo']
    }
  };

  const GUIDE_PARTS_PT_BR = [
    {
      badge: 'Parte 1',
      title: 'Básico da Loja',
      subtitle: 'Siga os botões destacados no seu Dia 1',
      pages: [
        {
          title: '1. Compre estoque no "Mercado Negro"',
          lead: 'Clique no botão destacado "Mercado Negro" no canto superior direito para adquirir curiosidades.',
          spotlightLabel: '▼ Comece aqui! Clique para comprar',
          steps: [
            { label: 'Meta', text: 'Quite sua dívida de <strong>45.000 G</strong> em <strong>90 dias de outono</strong>.' },
            { label: 'Próximo', text: 'Clique em <span class="guide-chip">Mercado Negro</span> no topo direito para avançar ao passo seguinte.' }
          ],
          tip: 'Você pode fechar este guia quando quiser clicando em "Fechar ×" ou "Pular".'
        },
        {
          title: '2. Escolha uma peça e clique em "Comprar"',
          lead: 'Defina quantas curiosidades deseja comprar e depois volte para a loja.',
          spotlightLabel: () => (typeof stock === 'function' && stock() > 0)
            ? '▼ Pronto! Clique para voltar à loja'
            : '✦ Escolha a quantidade e clique em "Comprar"',
          steps: [
            { label: 'Compra', text: 'Use <span class="guide-chip">−</span> <span class="guide-chip">＋</span> para definir a quantidade (1–10) e clique em <span class="guide-chip">Comprar</span> (à direita você pode <span class="guide-chip">Liberar</span> rotas).' },
            { label: 'Voltar', text: 'Ao terminar, clique em <span class="guide-chip">Voltar à loja</span> no canto superior direito.' }
          ],
          actionStatus: () => (typeof stock === 'function' && stock() > 0)
            ? `✓ Você comprou ${stock()} un.! Clique em "Voltar à loja" no topo direito.`
            : ''
        },
        {
          title: '3. Confira seu estoque na "Vitrine"',
          lead: 'Clique em qualquer espaço para ver estoque total, reserva e status de avaliação.',
          spotlightLabel: '✦ Clique em uma peça para ver detalhes',
          steps: [
            { label: 'Rótulo', text: 'Cada espaço mostra "Exp ○ · Av○ ?○ A○" (exposto, avaliado, sem avaliar, Grau A).' },
            { label: 'Detalhes', text: 'Clicando em uma peça você vê <strong>estoque total, reserva e custo</strong> (itens fora da vitrine podem entrar via <span class="guide-chip">Trocar peça</span>).' }
          ],
          tip: 'Pode abrir detalhes sem medo: o guia continua de onde parou ao fechar a janela.'
        },
        {
          title: '4. "Auto-expor", avaliação e preços',
          lead: 'Clique em "Auto-expor" acima das prateleiras para distribuir seu estoque automaticamente.',
          spotlightLabel: () => (typeof displayStock === 'function' && displayStock() > 0)
            ? '✦ Clique nas peças para avaliar ou ajustar preço'
            : '▼ Clique em "Auto-expor" para preencher a vitrine!',
          steps: [
            { label: 'Auto-expor', text: 'Escolha <span class="guide-chip">Recomendado</span> / <span class="guide-chip">Maior margem</span> / <span class="guide-chip">Queima</span> e clique em <span class="guide-chip">Auto-expor</span>.' },
            { label: 'Manual', text: 'Use <span class="guide-chip">＋ Expor</span> ou os detalhes (<span class="guide-chip">Expor +1</span>, <span class="guide-chip">Guardar −1</span>, <span class="guide-chip">Repor igual</span>, <span class="guide-chip">Avaliar 15 G</span>, <span class="guide-chip">−10</span> <span class="guide-chip">＋10</span> <span class="guide-chip">Definir</span>).' }
          ],
          tip: 'Veja a página de Avaliação em "Recursos Úteis" para detalhes dos Graus A/B/C e equipamentos especiais.',
          actionStatus: () => {
            if (typeof displayStock === 'function' && displayStock() > 0) {
              return `✓ ${displayStock()} un. exposta(s)! Avance para a próxima página para abrir a loja.`;
            }
            if (typeof stock === 'function' && stock() > 0) {
              return `Você tem ${stock()} un. no estoque. Experimente clicar em "Auto-expor"!`;
            }
            return '';
          }
        },
        {
          title: '5. "Abrir loja" e atendimento aos clientes',
          lead: 'Com a vitrine abastecida, clique em "Abrir loja" no topo direito para começar o dia.',
          spotlightLabel: () => (typeof state !== 'undefined' && state.phase === 'serving')
            ? '✦ Escolha "Vender" ou "Recusar"'
            : '▼ Clique aqui para abrir a loja!',
          steps: [
            { label: 'Venda', text: 'Após clicar em <span class="guide-chip">Abrir loja</span>, confira a oferta, escolha <span class="guide-chip">Vender</span> ou <span class="guide-chip">Recusar</span> e clique em <span class="guide-chip">Próximo</span> (ou <span class="guide-chip">Fechar caixa</span> no fim).' },
            { label: 'Ritmo', text: 'Use <span class="guide-chip">1×</span> <span class="guide-chip">×2</span> <span class="guide-chip">×4</span> acima do balcão para atendimento automático, ou <span class="guide-chip">Fechar já</span> para encerrar antes.' }
          ]
        },
        {
          title: '6. "Relatório do dia" e "Próximo dia →"',
          lead: 'Ao fechar, confira o balanço diário e avance para a próxima jornada.',
          spotlightLabel: () => (typeof state !== 'undefined' && state.phase === 'closed')
            ? '✦ Revise e clique em "Próximo dia →"'
            : '✦ Balanço e avanço liberam ao fechar',
          steps: [
            { label: 'Relatório', text: 'Abra <span class="guide-chip">Relatório do dia</span> para conferir vendas, custo e lucro bruto (após fechar você ainda pode comprar ou abater dívida).' },
            { label: 'Avançar', text: 'Clique em <span class="guide-chip">Próximo dia →</span> para seguir (após fechar o Dia 90 surge <span class="guide-chip">Balanço final →</span>).' }
          ],
          tip: 'Isso cobre o essencial! Siga para "Recursos Úteis" para dominar Avaliação, Códice, Livro-Razão e Equipamentos.'
        }
      ]
    },
    {
      badge: 'Parte 2',
      title: 'Recursos Úteis',
      subtitle: 'Domine Avaliação, Códice, Livro-Razão e Equipamentos',
      pages: [
        {
          title: 'Avaliação — Grau, preço e registro no Códice',
          lead: 'Toda peça recém-comprada chega "Sem avaliar". Avalie nos detalhes para revelar grau e valor real.',
          spotlightLabel: () => {
            const hasUnknown = typeof state !== 'undefined' && state.inventory?.some(x => !x.known && x.qty > 0);
            return hasUnknown ? '▼ Você tem peças sem avaliar! Clique aqui' : '✦ Clique em uma peça para avaliar';
          },
          steps: [
            { label: 'Como', text: 'Clique na peça na vitrine e depois em <span class="guide-chip">Avaliar 15 G</span> (só comprar não basta: <strong>avaliar registra no Códice</strong>).' },
            { label: 'Graus', text: 'Revela o valor justo: <strong>A: ~1,5×</strong> (vende bem caro) / <strong>B: 1,0×</strong> (base) / <strong>C: 0,7×</strong> (melhor descontar).' },
            { label: 'Equip.', text: 'Peças avaliadas vendem muito melhor. Itens nobres exigem <span class="guide-chip">Códice Celestial</span> ou <span class="guide-chip">Mesa de Selagem</span>; <span class="guide-chip">Lupa de Latão</span> (12 G) e <span class="guide-chip">Medidor de Luz</span> aumentam o retorno.' }
          ],
          actionStatus: () => {
            if (typeof state === 'undefined' || !Array.isArray(state.inventory)) return '';
            const unknown = state.inventory.reduce((n, x) => n + (!x.known ? x.qty : 0), 0);
            const known = state.inventory.reduce((n, x) => n + (x.known ? x.qty : 0), 0);
            const qualityA = state.inventory.reduce((n, x) => n + (x.known && x.quality === 'A' ? x.qty : 0), 0);
            const fee = typeof appraisalFee === 'function' ? appraisalFee() : 15;
            if (unknown > 0) return `Você tem ${unknown} peça(s) sem avaliar. Clique numa prateleira e teste "Avaliar ${fee} G"!`;
            if (known > 0) return `✓ Todas as ${known} peça(s) estão avaliadas (Grau A: ${qualityA}). Ajuste o preço conforme o valor.`;
            return 'Depois de comprar estoque, clique numa prateleira para avaliar pela janela de detalhes.';
          },
          tip: 'O Auto-expor prioriza automaticamente peças avaliadas ao expor curiosidades de alto valor.'
        },
        {
          title: 'Códice — Registros e pistas de obtenção',
          lead: 'Grimório que reúne a história, anotações de Lisette e origens de cada curiosidade avaliada.',
          spotlightLabel: () => (typeof state !== 'undefined' && state.phase === 'serving')
            ? '✦ Botão do Códice'
            : '✦ Suas avaliações ficam registradas aqui',
          steps: [
            { label: 'Abrir', text: 'Abra <span class="guide-chip">Códice</span> pelo menu e clique em <span class="guide-chip">Voltar à loja</span> para retornar.' },
            { label: 'Uso', text: '<strong>Avaliar</strong> registra categoria, raridade (★1–5), descrição, origem e nota de Lisette (18+ registros contam para o melhor final).' }
          ]
        },
        {
          title: 'Livro-Razão — Finanças, dívida e desempenho',
          lead: 'Abra "Livro e Equip." para acompanhar lucros, dívida restante e histórico de transações.',
          spotlightLabel: () => (typeof state !== 'undefined' && state.phase === 'serving')
            ? '✦ Botão Livro e Equip.'
            : '✦ Alterne as abas para finanças e dívida',
          steps: [
            { label: 'Dívida', text: 'Alterne entre <span class="guide-chip">Resumo</span>, <span class="guide-chip">Dívida</span>, <span class="guide-chip">Equipamentos</span> e <span class="guide-chip">Histórico</span>, e pague com <span class="guide-chip">Pagar 100 G</span> / <span class="guide-chip">Pagar máx.</span>.' },
            { label: 'Gestão', text: 'Use o gráfico diário (<span class="guide-chip">7 d</span> / <span class="guide-chip">30 d</span> / <span class="guide-chip">Tudo</span>) e <span class="guide-chip">Metas</span> para planejar pagamentos (sem juros).' }
          ]
        },
        {
          title: 'Equipamentos — Expansão, Avaliação e Divulgação',
          lead: 'Compre melhorias permanentes pelo painel de Equipamentos em "Livro e Equip.".',
          spotlightLabel: () => (typeof state !== 'undefined' && state.phase === 'serving')
            ? '✦ Botão Livro e Equip.'
            : '✦ Compre e gerencie melhorias aqui',
          steps: [
            { label: 'Tipos', text: 'Explore <span class="guide-chip">Expansão</span>, <span class="guide-chip">Avaliação</span> e <span class="guide-chip">Divulgação</span>; clique em cada item para ver requisitos e comprar (efeitos passivos).' },
            { label: 'Efeito', text: 'Expansão libera <strong>peças raras e estoque 12→38</strong>; Avaliação traz <strong>desconto e avaliação especial</strong>; Divulgação aumenta <strong>clientes e vendas de luxo</strong>.' }
          ],
          tip: 'Você pode reabrir este guia a qualquer momento pelo botão "Guia" em qualquer tela!'
        }
      ]
    }
  ];

  const OPENING_MEDIA_PT_BR = {
    opening_01: { label: 'Banimento dos Céus', placeholder: 'Uma cidade celestial de mármore branco. Vestida em trajes celestes, Lisette tem as asas removidas e é lançada rumo à Terra.' },
    opening_02: { label: 'Beco após a Queda', placeholder: 'Um beco empoeirado ao lado do Mercado Negro. Lisette jaz no chão com roupas rasgadas e faixas nas costas, ouvindo ao longe o tilintar de moedas e comércio.' },
    opening_03: { label: 'A Velha Loja de Antiguidades', placeholder: 'Uma loja empoeirada repleta de penas e frascos. Um senhor idoso estende um contrato enquanto Lisette, encantada com um vestido gótico preto e esmeralda, sorri orgulhosa.' },
    opening_04: { label: 'A Cobrança na Manhã Seguinte', placeholder: 'A mesma loja na manhã seguinte. Um cobrador truculento bate o contrato sobre o balcão diante de uma Lisette atônita ao revelar a dívida de 45.000 G.' }
  };

  const OPENING_SCENES_PT_BR = [
    {
      id: 'opening_01', act: 'Ato I', title: 'O Banimento', lines: [
        ['Voz dos Céus', 'Índice de talento: abaixo do padrão. Executando sentença de banimento.'],
        ['Lisette', '...Como é?'],
        ['Lisette', 'O quêêê?! Só pode haver algum engano!'],
        ['Lisette', 'Meu olho de avaliadora não tem rival em todos os Céus!'],
        ['Lisette', 'Eu jamais — JAMAIS — vou aceitar um veredito absurdo desses!']
      ]
    },
    {
      id: 'opening_02', act: 'Ato II', title: 'Juramento na Terra', lines: [
        ['Lisette', '...Nossa, que lugar insuportavelmente empoeirado.'],
        ['Lisette', 'Ainda assim, todo mundo aqui embaixo se mata por esses disquinhos de metal.'],
        ['Lisette', '...Ah!'],
        ['Lisette', 'Quer dizer que na Terra quem tem mais dinheiro é quem recebe mais respeito!'],
        ['Lisette', 'Pois muito bem: vou me tornar a pessoa mais rica deste mundo!'],
        ['Lisette', 'Oh-ho-ho-ho! Vou fazer todos se arrependerem de terem duvidado do meu talento!']
      ]
    },
    {
      id: 'opening_03', act: 'Ato III', title: 'Um Contrato Suspeito', lines: [
        ['Senhor Idoso', 'Ora... a senhorita deseja abrir um negócio próprio?'],
        ['Lisette', 'Exatamente! Procuro um estabelecimento distinto à altura da minha classe!'],
        ['Senhor Idoso', 'Então, o que acha desta loja aqui? Uma casa tradicional especializada em curiosidades angelicais.'],
        ['Lisette', 'Nossa...! Esta pena é autêntica!'],
        ['Lisette', 'E este frasco de vidro também... uma peça verdadeiramente notável!'],
        ['Senhor Idoso', 'Magnífico! Que olhar certeiro a senhorita tem!'],
        ['Lisette', 'Mas é claro! Minha visão de avaliadora jamais se engana!'],
        ['Senhor Idoso', 'Uma proprietária de respeito precisa vestir-se à altura. Deixo este vestido de brinde também.'],
        ['Lisette', 'Ora, que maravilha! Finalmente alguém com bom gosto neste lugar!'],
        ['Senhor Idoso', 'Pois bem, se puder assinar aqui no contrato...'],
        ['Lisette', 'Com o maior prazer!'],
        ['Lisette', 'Hmph! Finalmente, dona do meu próprio domínio!'],
        ['Senhor Idoso', 'Sim, sim... desejo-lhe a mais longa das prosperidades...']
      ]
    },
    {
      id: 'opening_04', act: 'Ato IV', title: 'O Prazo de 90 Dias', lines: [
        ['Cobrador', 'Ei. É você a nova dona?'],
        ['Lisette', 'Pois sim. E que assunto o traz aqui?'],
        ['Cobrador', 'O antigo dono devia 45.000 G. Pelo contrato, você acabou de herdar a dívida inteira.'],
        ['Lisette', '.........'],
        ['Lisette', '...Q-Quarenta e cinco... mil?'],
        ['Cobrador', 'Você tem 90 dias pra pagar. Se passar do prazo, a gente toma a loja.'],
        ['Lisette', 'E-Espere um instante!'],
        ['Lisette', 'Ninguém me disse uma única palavra sobre isso!'],
        ['Cobrador', 'Tá escrito bem certinho aqui no contrato.'],
        ['Lisette', 'As letras são minúsculas demais!'],
        ['Cobrador', 'Bom, boa sorte com isso aí, senhorita.'],
        ['Lisette', '.........'],
        ['Lisette', 'H-He... hehehe...'],
        ['Lisette', 'Pois muito bem! Aceito o desafio!'],
        ['Lisette', 'Com noventa dias inteiros, faturar meros 45.000 G vai ser moleza!'],
        ['Lisette', '.........'],
        ['Lisette', '...A propósito...'],
        ['Lisette', 'O que exatamente significa "comprar estoque no atacado"?']
      ]
    }
  ];

  const ENDING_SCRIPTS_PT_BR = Object.freeze({
    ending_01: {
      description: 'Não conseguiu quitar a dívida, mas nem o cobrador foi capaz de tomar seu orgulho.',
      lines: [
        [null, 'O sino da porta toca. O cobrador entra na loja.'],
        ['Cobrador', '...Chegou o dia combinado.'], ['Lisette', '.........'], ['Cobrador', 'Tá com o dinheiro pronto, né?'], ['Lisette', 'B-Bem, veja...'], ['Cobrador', 'Ainda falta tudo isso aqui nas contas.'],
        [null, 'Dívida restante: {debt} G'], ['Lisette', '...Faltou tão pouco...'], ['Cobrador', 'Combinado é combinado. A loja passa pras nossas mãos.'], ['Lisette', 'N-Não pode ser...!'], ['Cobrador', 'Passa a chave.'],
        [null, 'Uma chave metálica tilinta suavemente sobre o balcão.'], ['Lisette', '.........'], ['Cobrador', 'Sem ressentimentos. É assim que os negócios funcionam na Terra.'],
        [null, 'O cobrador vai embora. A porta se fecha e a loja mergulha em silêncio.'], ['Lisette', '...Então eu fracassei de novo.'], ['Lisette', 'Primeiro nos Céus, e agora na Terra...'],
        [null, 'Um breve silêncio.'], ['Lisette', '.........'], ['Lisette', '...Não.'],
        ['Lisette', 'Desta vez, finalmente entendi um pouco o que é o comércio.'], ['Lisette', 'Portanto...'], ['Lisette', 'Da próxima vez, eu jamais perderei!'],
        [null, 'Lisette ergue o queixo. A tela escurece lentamente.']
      ]
    },
    ending_02: {
      description: 'Sobrou apenas um punhado de moedas de ouro... e a única loja no mundo verdadeiramente sua.',
      lines: [
        [null, 'Tilintar de moedas sendo contadas. O baque seco de um livro-razão se fechando.'], ['Cobrador', '...45.000 G. Conferido e quitado até o último centavo.'], ['Lisette', 'H-He...'], ['Lisette', 'Mas é claro... Não existe impossível para alguém da minha...'],
        ['Cobrador', 'Você tá com cara de quem vai desmaiar a qualquer segundo.'], ['Lisette', 'Impressão sua...'], ['Cobrador', 'Tanto faz. Conta zerada. A loja é toda sua.'], ['Lisette', '...Sim.'], ['Cobrador', 'Se cuida. E vê se não vai parar na minha caderneta de novo.'],
        [null, 'A porta se fecha. Alguns segundos de quietude.'], ['Lisette', '.........'], ['Lisette', '.........Eu sobrevivi mesmo...!'], [null, 'Lisette desaba de braços abertos sobre o balcão.'],
        ['Lisette', 'Não quero ver outra moeda de ouro na minha frente nunca mais...'], [null, 'Do lado de fora da porta, ouve-se a voz de um cliente.'], ['Cliente', 'Com licença, ainda estão abertos?'], ['Lisette', '.........'], ['Lisette', '...Claro que estamos!'], ['Lisette', 'Seja bem-vindo a O Gabinete de Curiosidades do Anjo!'],
        [null, 'Lisette se ergue às pressas, toda afobada. A tela escurece.']
      ]
    },
    ending_03: {
      description: 'A garota banida pelos Céus ergueu-se na Terra como uma verdadeira mercadora.',
      lines: [
        [null, 'Uma bolsa pesada de ouro pousa sobre o balcão.'], ['Cobrador', '...Pago integralmente, até a última moeda.'], ['Lisette', 'Oh-ho-ho! O único desfecho digno de mim!'], ['Cobrador', 'Tenho que admitir: nunca achei que uma patricinha mimada fosse conseguir.'], ['Lisette', 'Que sirva de lição para nunca mais subestimar o meu talento!'],
        ['Cobrador', 'Logo você, que no primeiro dia nem sabia o que era comprar estoque.'], ['Lisette', 'I-Isso já é passado!'], ['Cobrador', 'Até no Mercado Negro o nome da sua loja já tá correndo solto.'], ['Lisette', 'Ora! E como não iria? Fique à vontade para espalhar ainda mais!'],
        ['Cobrador', '...Você não muda mesmo, né?'], ['Cobrador', 'Mas da próxima vez faz um favor e lê as letras miúdas.'], ['Lisette', 'Não precisa ficar me lembrando!'],
        [null, 'O cobrador se despede. O sino da porta tilinta alegremente.'], ['Lisette', '...Hehe.'], ['Lisette', 'Esta pequena loja ficou bem esplêndida, não acha?'], ['Lisette', 'Pensar em quanta poeira havia aqui quando cheguei.'],
        [null, 'O olhar percorre com calma as prateleiras repletas de curiosidades.'], ['Lisette', 'Agora... que prodígios chegarão aqui a seguir?'], ['Lisette', 'A minha história está apenas começando!'], [null, 'Uma luz cálida banha o salão da loja. A tela escurece.']
      ]
    },
    ending_04: {
      description: 'O anjo taxado de incompetente encontrou na Terra um valor inteiramente seu.',
      lines: [
        [null, 'Um burburinho animado toma a loja próspera em meio ao tilintar de moedas.'], ['Cliente A', 'Dizem que esta peça raríssima só se encontra aqui!'], ['Cliente B', 'Quando se trata de relíquias celestes, todos recomendam passar primeiro pela avaliação da Lady Lisette.'], ['Lisette', 'Oh-ho-ho! Que bom gosto impecável todos os senhores possuem!'],
        [null, 'Os clientes se vão e a calma retorna. O cobrador fecha o último livro-razão.'], ['Cobrador', '...Dívida quitada. E olha só, que jeito de prosperar.'], ['Lisette', 'Ainda é cedo demais para se impressionar.'], ['Cobrador', 'Hã?'], ['Lisette', 'Não vai achar que pretendo parar por aqui!'], ['Cobrador', '...Você virou mesmo uma mercadora de peso.'],
        [null, 'O cobrador parte. Uma melodia noturna serena envolve a loja.'], ['Lisette', '.........'], ['Lisette', 'Lembrando daquele dia em que fui lançada à Terra...'], ['Lisette', 'Achei que tinha perdido absolutamente tudo.'],
        [null, 'Lisette contempla as vitrines reluzentes de sua loja.'], ['Lisette', 'E, no entanto, olhe ao redor: tantos tesouros descobertos pelos meus próprios olhos.'], ['Lisette', '...Hehe.'], [null, 'Lisette olha pela janela para a distante cidade celestial no alto.'],
        ['Lisette', 'Olhem bem lá de cima, habitantes dos Céus.'], ['Lisette', 'Podem se arrepender à vontade de terem me chamado de incompetente!'], ['Lisette', 'Nenhum número mesquinho decide o verdadeiro valor do talento de alguém!'], ['Lisette', 'E eu acabei de provar isso sem sombra de dúvida!'],
        [null, 'Lisette estufa o peito com orgulho.'], ['Lisette', 'Oh-ho-ho-ho!'], [null, 'Além da janela brilha a cidade celestial. A placa da loja permanece um instante antes de escurecer lentamente.']
      ]
    }
  });

  const NORMAL_EVENTS_PT_BR = {
    N01: {
      title: 'Etiqueta Trocada', actor: 'Cliente de Passagem',
      lines: [
        ['Lisette', 'Ora! Um cliente esperando antes mesmo de eu abrir!'],
        ['Cliente de Passagem', 'Claro, com um preço desses, quem não compraria?'],
        ['Lisette', 'Hmph. Cada peça do meu gabinete é uma pechincha esplêndida!'],
        ['Cliente de Passagem', 'Pena de Anjo por 10 G, é sério?'],
        ['Lisette', '.........'],
        ['Lisette', '...Dez?'],
        ['Cliente de Passagem', 'Acho que você errou a etiqueta, senhorita.'],
        ['Lisette', 'I-Isso é impossí... ai!!']
      ],
      choices: [['A', 'Corrigir a etiqueta na hora'], ['B', 'Dar pequeno desconto de desculpa']]
    },
    N02: {
      title: 'A Pena Devolvida', actor: 'Cliente',
      lines: [
        ['Cliente', 'Essa pena que comprei ontem... quero devolver.'],
        ['Lisette', 'Ora essa. Não foi do seu agrado?'],
        ['Cliente', 'Ela treme à noite. E pior: fica sussurrando o nome de alguém.'],
        ['Lisette', '.........'],
        ['Lisette', 'Nossa... isso parece extraordinariamente raro.'],
        ['Cliente', 'Pare de admirar e dê um jeito nisso!']
      ],
      choices: [['A', 'Aceitar a devolução'], ['B', 'Recusar a devolução']]
    },
    N03: {
      title: 'Mascate Suspeito', actor: 'Mascate',
      lines: [
        ['Mascate', 'Ei, senhorita, trouxe uma preciosidade. Faço uma Pena de Anjo a preço especial.'],
        ['Lisette', 'Ora! Um tratamento especial em reconhecimento ao meu talento?'],
        ['Mascate', 'Com certeza! Dá pra ver de longe que a senhorita nasceu pra brilhar.'],
        ['Lisette', 'Oh-ho-ho! Finalmente alguém com olho para distinção!'],
        ['Mascate', '...E então, o que me diz?']
      ],
      choices: [['A', 'Comprar na hora'], ['B', 'Avaliar antes de comprar'], ['C', 'Recusar']]
    },
    N04: {
      title: 'Indicação de Cliente', actor: 'Cliente Habitual',
      lines: [
        ['Cliente Habitual', 'Estão comentando que a sua loja anda ganhando ótima fama ultimamente.'],
        ['Lisette', 'Mas é claro! Comigo como proprietária, como não ganharia?'],
        ['Cliente Habitual', 'Quer que eu indique alguns conhecidos meus?'],
        ['Lisette', 'Ora! Sim, por favor!'],
        ['Cliente Habitual', 'Claro que vai fazer um agrado pra quem vier por minha indicação, né?'],
        ['Lisette', '...Como é?']
      ],
      choices: [['A', 'Dar desconto a indicados'], ['B', 'Receber pelo preço normal']]
    },
    N05: {
      title: 'O Frasco Rachado', actor: null,
      lines: [
        ['Lisette', 'Pois bem, vamos arrumar a mercadoria de hoje com toda a elegância...'],
        ['Narração', 'Tlec.'],
        ['Lisette', '...Hã?'],
        ['Lisette', 'Uma rachadura... no vidro?'],
        ['Narração', 'O líquido lá dentro começa a vazar lentamente.'],
        ['Lisette', 'E-Ei! Não vaze sem a minha permissão!']
      ],
      choices: [['A', 'Consertar o frasco'], ['B', 'Liquidar barato com avaria'], ['C', 'Descartar']]
    },
    N06: {
      title: 'A Senhora Pechinchadeira', actor: 'Senhora',
      lines: [
        ['Senhora', 'Seja um amor e dê um descontinho nessa peça, sim?'],
        ['Lisette', 'Com licença, esta é uma curiosidade de nobre linhagem celestial!'],
        ['Senhora', 'Você teria coragem de cobrar preço cheio de uma pobre senhora?'],
        ['Lisette', 'Ugh...'],
        ['Senhora', 'Vamos, faça uma pequena graça para esta velhinha, querida.'],
        ['Lisette', 'P-Pechinchar nunca esteve no currículo dos Céus!']
      ],
      choices: [['A', 'Vender com desconto'], ['B', 'Recusar a pechincha']]
    },
    N07: {
      title: 'Pó de Asas Falso', actor: 'Mascate',
      lines: [
        ['Mascate', 'Consegui Pó de Asas Celestial legítimo!'],
        ['Lisette', 'Ah, é mesmo?'],
        ['Mascate', 'Claro! Olha só esse brilho!'],
        ['Lisette', '.........'],
        ['Lisette', '...Curioso. A luminescência oscila de um jeito bem artificial.'],
        ['Mascate', 'I-Isso é impressão sua!']
      ],
      choices: [['A', 'Comprar barato mesmo assim'], ['B', 'Mandá-lo embora']]
    },
    N08: {
      title: 'Dia de Chuva', actor: null,
      lines: [
        ['Narração', 'Uma chuva pesada castiga sem trégua as vidraças da loja.'],
        ['Lisette', '...Nossa, que temporal implacável.'],
        ['Lisette', 'Quase ninguém vai sair à rua com um tempo desses.'],
        ['Lisette', '...Não! Não vou me render a uma simples tempestade!']
      ],
      choices: [['A', 'Distribuir panfletos extras'], ['B', 'Abrir normalmente']]
    },
    N09: {
      title: 'O Pequeno Anjo Perdido', actor: 'Criança sem Asas',
      lines: [
        ['Criança', '...Com licença...'],
        ['Lisette', 'Ora. O que houve?'],
        ['Criança', 'Eu não sei como voltar pra casa...'],
        ['Lisette', '.........'],
        ['Narração', 'O olhar de Lisette pousa nas costas da criança, onde restam tênues cicatrizes de asas cortadas.'],
        ['Lisette', '...Entendo. Então você também...'],
        ['Criança', '...?'],
        ['Lisette', 'Aham! Antes de tudo, coma algo quente primeiro!']
      ],
      choices: [['A', 'Dar comida e buscar abrigo'], ['B', 'Indicar o abrigo municipal']]
    },
    N10: {
      title: 'Guerra de Preços', actor: 'Mercador Vizinho',
      lines: [
        ['Mercador Vizinho', 'A loja em frente acabou de lançar uma liquidação pesada.'],
        ['Lisette', 'Ora essa! Que jeito vulgar de fazer comércio.'],
        ['Mercador Vizinho', 'Não vão acabar levando sua clientela?'],
        ['Lisette', 'Hmph! Então ousam me desafiar para um duelo comercial!']
      ],
      choices: [['A', 'Baixar preços para competir'], ['B', 'Competir só pela qualidade']]
    },
    N11: {
      title: 'Encomenda em Dobro', actor: 'Mensageiro Nobre',
      lines: [
        ['Mensageiro', 'Meu senhor deseja adquirir dois exemplares desta peça.'],
        ['Lisette', 'Ora! Um cliente de grande porte!'],
        ['Mensageiro', 'Como levaremos dois de uma vez, poderia conceder um leve desconto?'],
        ['Lisette', '...Um desconto?'],
        ['Mensageiro', 'Sim. Posso pagar em ouro agora mesmo.'],
        ['Lisette', 'H-Hmph. Então isso é uma negociação comercial de verdade!']
      ],
      choices: [['A', 'Aceitar o pedido duplo'], ['B', 'Manter o preço integral']]
    },
    N12: {
      title: 'Faxina da Loja', actor: null,
      lines: [
        ['Lisette', '...Oh?'],
        ['Narração', 'Ao passar o dedo enluvado pela prateleira, fica um risco grosso de poeira.'],
        ['Lisette', 'O-O que toda essa poeira está fazendo aqui?!'],
        ['Lisette', 'Um gabinete ilustre não pode parecer uma ruína abandonada!'],
        ['Lisette', '...Espere? Já estava assim quando eu me mudei?']
      ],
      choices: [['A', 'Contratar limpeza'], ['B', 'Limpar você mesma'], ['C', 'Deixar como está']]
    }
  };

  const SPECIAL_EVENTS_PT_BR = {
    S01: {
      title: 'A Pena que Chora', actor: 'Visitante de Véu',
      lines: [
        ['Narração', 'Alta madrugada, um choro baixinho ecoa das prateleiras vazias.'],
        ['Lisette', '...Alô? Tem alguém aí?'],
        ['Narração', 'Sobre a prateleira repousa uma única Pena de Anjo avaliada.'],
        ['Narração', 'Toda vez que a pena treme, um soluço tênue paira no ar.'],
        ['Lisette', '...Não é possível que esta pena esteja chorando de verdade?'],
        ['Lisette', 'Francamente, a mercadoria devia ficar quieta fora do expediente...'],
        ['Narração', 'Na manhã seguinte chega um visitante com o rosto coberto por um véu.'],
        ['Visitante de Véu', 'Ontem à noite, ouvi uma voz saindo desta loja.'],
        ['Lisette', '...O senhor também ouviu?'],
        ['Visitante de Véu', 'Venda-me essa pena. Pago cinco vezes o valor de mercado.'],
        ['Lisette', '...O senhor parece extraordinariamente bem informado.']
      ],
      choices: [['A', 'Vender por preço altíssimo'], ['B', 'Guardar sem vender'], ['C', 'Descartá-la']],
      replies: {
        A: [['Visitante de Véu', 'Finalmente... poderá descansar em paz.'], ['Lisette', '...Descansar? De quem está falando?'], ['Narração', 'O visitante vai embora sem responder.']],
        B: [['Lisette', '...Eu mesma vou descobrir a verdade por trás dessa voz.'], ['Narração', 'Naquela noite, a pena nunca mais chorou.']],
        C: [['Lisette', '...Não consigo deixá-la chorando nem mais um instante.']]
      }
    },
    S02: {
      title: 'O Colecionador Silencioso', actor: 'Colecionador Mascarado',
      lines: [
        ['Narração', 'Um cliente de máscara negra entra sem dizer uma única palavra.'],
        ['Lisette', 'Seja bem-vindo. O que procura hoje?'],
        ['Narração', 'Sem falar nada, aponta direto para a Vitrine com Tranca.'],
        ['Lisette', '...Esta peça aqui?'],
        ['Narração', 'Ele desliza um bilhete sobre o balcão. O valor escrito é o triplo do preço definido.'],
        ['Lisette', '.........'],
        ['Lisette', 'Ora, que cliente imensamente generoso.'],
        ['Narração', 'Um segundo bilhete adverte: "Não pergunte de onde veio."']
      ],
      choices: [['A', 'Vender'], ['B', 'Recusar']],
      replies: {
        A: [['Lisette', '...Entendido. Muito obrigada pela compra.'], ['Narração', 'Pegando a peça, o visitante desaparece sem fazer um único barulho.']],
        B: [['Lisette', 'Peço desculpas, mas este gabinete também tem seus próprios princípios.'], ['Narração', 'O mascarado parte em silêncio.']]
      }
    },
    S03: {
      title: 'Carta Selada dos Céus', actor: 'Contrabandista',
      lines: [
        ['Narração', 'Um envelope prateado jaz na soleira, lacrado com o brasão dos Céus.'],
        ['Lisette', '...Isto é...'],
        ['Narração', 'Seus dedos param no ar.'],
        ['Lisette', 'Escrita de selagem celestial... Por que aqui?'],
        ['Narração', 'Nesse instante, um contrabandista surge do beco.'],
        ['Contrabandista', 'Quer saber o que tem dentro ou transformar direto em ouro?'],
        ['Lisette', '...Que pergunta mais atrevida.'],
        ['Contrabandista', 'Esse envelope vale uma boa grana. Desde que o selo continue intacto.']
      ],
      choices: [['A', 'Decifrar a carta'], ['B', 'Vender ao contrabandista'], ['C', 'Guardar selada']],
      replies: {
        A: [['Lisette', '...Consegui decifrar.'], ['Narração', '"Um par de asas sem registro foi avistado na Terra."'], ['Lisette', '...O que diabos isso quer dizer?']],
        B: [['Contrabandista', 'Escolha esperta.'], ['Lisette', '...São só negócios. Sim, apenas negócios.']],
        C: [['Lisette', 'Por enquanto... vou fingir que nunca vi isso.']]
      }
    },
    S04: {
      title: 'O Olho Selado', actor: null,
      lines: [
        ['Lisette', '...Que estranho.'],
        ['Narração', 'Dentro da vitrine, o olho selado no vidro gira devagar.'],
        ['Narração', 'Quando Lisette vai à direita, a íris a segue; à esquerda, também.'],
        ['Lisette', '...Você está olhando para mim?'],
        ['Narração', 'Com calma deliberada, o olho pisca.'],
        ['Lisette', '...Ah!'],
        ['Narração', 'Após um silêncio tenso, Lisette endireita a postura.'],
        ['Lisette', '...Faça o favor de não subestimar uma mestra avaliadora.']
      ],
      choices: [['A', 'Reforçar o selo'], ['B', 'Vender assim mesmo'], ['C', 'Retirar da venda hoje']],
      replies: {
        A: [['Lisette', '...Pronto. Isso deve mantê-lo bem comportado.'], ['Narração', 'O olho se fecha serenamente.']],
        B: [['Lisette', '...Que ótimo que encontrou um novo dono.'], ['Narração', 'Por uma fresta do embrulho, o olho continuava fixo nela.']],
        C: [['Lisette', '...Hoje você vai tirar um pequeno descanso.']]
      }
    },
    S05: {
      title: 'Convite para o Leilão', actor: 'Leiloeiro',
      lines: [
        ['Narração', 'Chega à loja um envelope preto com um convite escrito em tinta dourada.'],
        ['Lisette', 'Nossa! Um convite para um leilão exclusivo?'],
        ['Lisette', 'Hmph! Finalmente meu talento recebe o devido reconhecimento!'],
        ['Narração', 'Sob a cidade, mercadores mascarados reúnem-se num salão à luz de velas.'],
        ['Leiloeiro', 'Lote destaque desta noite: um Cristal de Memória, qualidade garantida.'],
        ['Lisette', '...Essa sim é uma verdadeira maravilha.'],
        ['Leiloeiro', 'O lance inicial é de 1.600 G.']
      ],
      choices: [['A', 'Arrematar o lance'], ['B', 'Deixar passar']],
      replies: {
        A: [['Lisette', 'Oh-ho-ho! Tentar me vencer num leilão... faltam cem anos para vocês!']],
        B: [['Lisette', '...Vamos chamar a saída de hoje de "pesquisa de mercado".'], ['Narração', 'O martelo bate e o cristal vai para outro mercador.']]
      }
    },
    S06: {
      title: 'A Auréola Perdida', actor: 'Cliente Encapuzado',
      lines: [
        ['Narração', 'Pouco antes do fechamento, uma figura solitária entra oculta sob um capuz fundo.'],
        ['Cliente Encapuzado', '...Mostre-me a auréola.'],
        ['Lisette', 'Refere-se a esta peça?'],
        ['Cliente Encapuzado', '...Sem dúvida.'],
        ['Lisette', 'Parece entender bastante de relíquias celestes.'],
        ['Cliente Encapuzado', 'Essa relíquia não pertence à Terra.'],
        ['Lisette', '...Ora essa. Meu gabinete está cheio de coisas que não pertencem à Terra.'],
        ['Narração', 'O visitante solta um riso baixo.'],
        ['Cliente Encapuzado', 'Então pagarei o que ela vale.']
      ],
      choices: [['A', 'Vender por quantia régia'], ['B', 'Recusar e guardar']],
      replies: {
        A: [['Cliente Encapuzado', 'Finalmente poderei devolvê-la.'], ['Lisette', '...Devolver o quê, exatamente?'], ['Narração', 'O visitante não responde.']],
        B: [['Lisette', 'Ainda não terminei de medir o real valor desta relíquia.'], ['Cliente Encapuzado', '...Você vai se arrepender.'], ['Lisette', 'Se vou me arrepender ou não, quem decide sou eu.']]
      }
    }
  };

  const DEBT_EVENT_DATA_PT_BR = {
    D01: {
      title: 'Primeira Cobrança',
      base: [
        ['Narração', 'A porta da loja se abre e entra um homem familiar até demais.'],
        ['Cobrador', 'E aí. Os negócios vão bem?'],
        ['Lisette', 'Oh-ho-ho! Esplendidamente, é claro!'],
        ['Cobrador', 'Sei. E quanto você já pagou?'],
        ['Lisette', '.........'],
        ['Cobrador', '...Ei.'],
        ['Lisette', 'E-Eu estou só esquentando os motores!'],
        ['Cobrador', 'Já passou um terço do outono. Não esquece o trato.'],
        ['Lisette', 'Como se eu pudesse esquecer!']
      ],
      good: [
        ['Cobrador', '...Olha só. Já pagou tudo isso?'],
        ['Lisette', 'Mas é claro! Começando a entender a dimensão do meu talento?'],
        ['Cobrador', 'Só não se empolga e compra estoque demais.']
      ],
      paid: [
        ['Cobrador', '...Nunca pensei que você fosse zerar a conta tão cedo.'],
        ['Lisette', 'Oh-ho-ho! Uma mera ninharia para mim!'],
        ['Cobrador', 'Então aproveita pra tocar a sua própria loja daqui pra frente.']
      ]
    },
    D02: {
      title: 'Vistoria Intermediária',
      base: [
        ['Narração', 'O cobrador se debruça no balcão para espiar o livro-razão.'],
        ['Cobrador', 'Já tá na hora de levar isso a sério, senhorita.'],
        ['Lisette', 'Eu levo a sério desde o primeiro dia!'],
        ['Cobrador', '...Engraçado, porque a sua conta ainda tá bem pesada.'],
        ['Lisette', '...Tsc!'],
        ['Cobrador', 'Faltam trinta dias. Quero ver números de verdade.']
      ],
      good: [
        ['Cobrador', '...Nada mal. Quase não falta nada pra quitar.'],
        ['Lisette', 'Hmph! Jamais subestime a minha genialidade!'],
        ['Cobrador', 'Mesmo assim, não baixa a guarda até a última moeda.']
      ],
      bad: [
        ['Cobrador', '...Nesse ritmo, vou acabar pegando as chaves da loja de volta.'],
        ['Lisette', 'I-Isso jamais vai acontecer!'],
        ['Cobrador', 'Trinta dias restantes. Melhor fazer um milagre.']
      ],
      paid: [
        ['Cobrador', 'Não tem mais nada pra cobrar. Só passei pra dar uma olhada na loja.'],
        ['Lisette', 'Ora! Então certamente pretende comprar alguma coisa?'],
        ['Cobrador', '...Sempre pensando em vender, hein.']
      ]
    },
    D03: {
      title: 'Último Aviso',
      base: [
        ['Narração', 'Um vento frio de outono balança a porta da frente.'],
        ['Cobrador', 'Faltam dez dias.'],
        ['Lisette', '...Eu sei perfeitamente.'],
        ['Cobrador', 'Sem desculpas daqui pro final.'],
        ['Lisette', 'Não tenho a menor intenção de dar desculpas.'],
        ['Cobrador', '...Heh.'],
        ['Lisette', 'Vou defender esta loja com as minhas próprias mãos — pode guardar minhas palavras.'],
        ['Cobrador', '...Vou cobrar isso de você.']
      ],
      good: [
        ['Cobrador', 'Dez dias e só falta uma migalha.'],
        ['Lisette', 'Pois sim. Depois de chegar até aqui, não vou vacilar agora.'],
        ['Cobrador', 'Não tropeça na linha de chegada.'],
        ['Lisette', 'Mas é claro. Continuarei negociando até o último dia.']
      ],
      bad: [
        ['Cobrador', 'Você acha mesmo que consegue juntar isso tudo em dez dias?'],
        ['Lisette', '.........'],
        ['Cobrador', 'Sem desculpas daqui pro final.'],
        ['Lisette', '...Eu sei.'],
        ['Lisette', 'Mesmo assim, recuso-me a desistir antes do último sino.']
      ],
      paid: [
        ['Cobrador', 'O outono tá acabando. Ainda não acredito que não tem nada pra cobrar.'],
        ['Lisette', 'Hmph. Considere o meu talento devidamente provado!'],
        ['Cobrador', '...É. Como mercadora, eu tiro o chapéu.'],
        ['Lisette', '...Mas é claro!']
      ]
    }
  };

  const STORY_ACTORS_PT_BR = {
    S01: 'Visitante de Véu',
    S02: 'Colecionador Mascarado',
    S03: 'Contrabandista',
    S05: 'Leiloeiro',
    S06: 'Cliente Encapuzado',
    D01: 'Cobrador',
    D02: 'Cobrador',
    D03: 'Cobrador'
  };

  root.STORY_PT_BR = {
    CODEX_RARITY_LABELS_PT_BR,
    CODEX_MANUSCRIPT_PT_BR,
    GUIDE_PARTS_PT_BR,
    OPENING_MEDIA_PT_BR,
    OPENING_SCENES_PT_BR,
    ENDING_SCRIPTS_PT_BR,
    NORMAL_EVENTS_PT_BR,
    SPECIAL_EVENTS_PT_BR,
    DEBT_EVENT_DATA_PT_BR,
    STORY_ACTORS_PT_BR
  };
})(typeof window !== 'undefined' ? window : globalThis);
