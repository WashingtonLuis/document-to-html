export function circuit(text) {
	text = padronizaCircuit(text);
	text = corrigirPalavras(text);
	text = padronizaCircuit(text);
	text = text.replace(/(?<=\n)(\d+\t(?:Rua|R\.?|Avenida|Av\.?|Travessa|Alameda|Estrada)[^\t]+)\t(?!\d)([^\t]+)/gi,'$1\t\t$2');
	return text;
}

function padronizaCircuit(text) {
	text = text
		.replace(/<p># Address<\/p>\n?<p>Estimated Arrival<\/p>\n?<p>Time<\/p>\n?<p>Actual Arrival Time Notes<\/p>\n?/gi, '')
		.replace(/<p># Address<\/p>\n?<p>Estimated<\/p>\n?<p>Arrival Time<\/p>\n?<p>Actual Arrival<\/p>\n?<p>Time<\/p>\n?<p>Notes<\/p>\n?/gi, '')
		.replace(/<p># Address<\/p>\n?<p>Estimated Arrival<\/p>\n?<p>Time<\/p>\n?<p>Notes<\/p>\n?/gi, '')
		.replace(/<p># Address<\/p>\n?<p>Estimated<\/p>\n?<p>Arrival Time<\/p>\n?<p>Notes<\/p>\n?/gi, '')
		.replace(/(?<=<p>\d+)<\/p>\n<p>(?=Rua|Avenida)/gi, '\t')
		.replace(/(?<=vizinho|a)<\/p><p>(?=\d+)/gi, ' ')
		.replace(/<\/p>\n?<p>((?:\d+)? ?min)/gi, '$1')
		.replace(/<\/p>\n?<p>((?:\d+)? ?h ?\d+ ?min)/gi, '$1')
		.replace(/(\d+-)<\/p>\n<p>(\d+)/gi, '$1$2')
		.replace(/(\d+)<\/p>\n<p>(-\d+)/gi, '$1$2')
		.replace(/<p>/gi, '')
		.replace(/<\/p>/gi, '\n')
		.replace(/\# Address Estimated Arrival Time Actual Arrival Time Notes/gi, '')
		.replace(/\n\n/g, '\n')
		.replace(/\n(\d\d:\d\d)/gi, ' $1')
		.replace(/\n([A-Z]+)/gi, ' $1')
		.replace(/\n(\d{1,4}-\d{3})/gi, '$1')
		.replace(/(\d{1,5}-\d{0,2})\n(\d{1,3})/gi, '$1$2')
		.replace(/(\d\d:\d\d)/gi, ' $1 ')
		.replace(/[ ]+/gi, ' ')
		.replace(/(?<=(?:R\.?|Rua|Av\.?|Avenida).*?,)\n(\d+)/gi, ' $1')
		.replace(/(\d+) (.*?), (?:número )?(\d+)(?: |, )?((?:ap|apto|apartamento|bl|b|bloco|t|torre|casa|sala) ?(?:\d+)? ?(?:(?:ap|apto|apartamento|bl|b|bloco|t|torre|casa|sala) ?(?:\d+)?)?)? ?,? (.*?), ?(?:Uberaba,)? ?(\d{5}-\d{3}) (\d+:\d+) ?(\d+:\d+)? ?(?:\((?:Adiantado|Atrasado) .*?\))?(.*?)?/gi, '$1\t$2\t$3\t$5\t$6\t$7\t$8\t$4 $9')
		.replace(/\t[ ]+/gi, '\t')
		.replace(/apto\b|apartamento|apt\b|AP\b/gi, 'ap')
		.replace(/[\t ]*(\d{2}:\d{2})[\t ]*/g, '\t$1\t')
		.replace(/, Uberaba, /gi, '\t')
		.replace(/\t(?:Uberaba|Uberlândia)\t/gi, '\t')
		.replace(/(?<=\d+) (?=Rua|Avenida)/gi, '\t')
		.replace(/(?<=(?:Avenida|Rua)[^,]*, ?\d+), ?/gi, '\t')
		.replace(/(?<=(?:Avenida|Rua)[^,]*), ??/gi, '\t')
		.replace(/(?<=\n\d+) /gi, '\t')
		.replace(/(?<=\n\d+) /gi, '\t')
		.replace(/(?<=\d+:\d+)\t\t ?(?=\d+:\d+)/gi, '\t')
		.replace(/\t?\((?:Adiantado|Atrasado).*?\)/gi, '')
		.replace(/(380\d{0,2}-?)\n(\d|-)/gi, '$1$2')
		.replace(/<div><br><\/div>/gi, '')
		.replace(/(\d+:\d+) +(\w+)/gi, '$1\t$2')
		.replace(/(Morumbi|Benedito|Maria|Beija Flor|Residencial Nova Era|Jockey Park|Pacaembu II|Tamareiras|Bela|espanha|Copacabana|Girassóis IV|Marajo I|Girassóis|Olinda|Recanto das Torres|Guanabara|Eugenio|Costa Teles|Vila Esperança|Abadia|Amui ?(?:I+|IV)?|Glória|Mendes ?(?:I+)?|São José|Manhattan|Colibri|Independente|Unidos|Dominicanas|Vitoria|Azevedo|Ipiranga|Barbosa|I+|Américas|Sol|Flores|Laranjeiras|Franco|Ozanan|Nova|Primavera|Conjunto Uberaba|Real)[,	 ]*Uberaba/gi, '$1')
		.replace(/Uberaba[, \t]*(Jardim Marajo|Residencial Parque dos Girassóis III)/gi, '$1')
		.replace(/Palis de Oliveira[, \t]*(Conjunto Cassio Rezende)/gi, '$1')
		.replace(/(\d+\t ?(?:minas gerais|Morumbi))\t ?(\d+:\d+)/gi, '$1\t\t$2')
		.replace(/(\d+\tCondomínio Portal Beija-Flor\t151)\tRua Professor Antônio Simões Borges/gi, '$1')
		.replace(/(\d+\tRua Sarah? Abdanur\t\d+)\tRua Sarah? Abdanur/gi, '$1')
		.replace(/(Rua Elpenor Marquez da Silva\t\d+)\tRua Dois/gi, '$1')
		.replace(/(\d+\tAvenida Coronel Joaquim de O\. Prata\t\d+)\tAvenida Coronel Joaquim de Oliveira Prata	Parque[\t ]*/gi, '$1\t')
		.replace(/Residencial Maison du Parc\tVila Frei Eugenio/gi, 'Residencial Maison du Parc/Vila Frei Eugenio')
		.replace(/Rua Luciano Marajo de Carvalho\t(\d+)\tAvenida Luciano Marajó Carvalho/gi, 'Avenida Luciano Marajó Carvalho\t$1')
		.replace(/Unique II\tQuinta da Boa Esperança/gi, 'Quinta da Boa Esperança')
		.replace(/(?:Avenida|Av.) Dom Antônio Alberto Guimarães\t+Rezende/gi, 'Avenida Dom Antônio Alberto Guimarães Rezende')
		.replace(/Rua Luís Sérgio de Sousa Oliveira\t(?:Parque|PQ) das Laranjeiras/gi, 'Parque das Laranjeiras')
		.replace(/Rua B11\tParque das Laranjeiras/gi, 'Parque das Laranjeiras')
		.replace(/Rua Doutor\tcidade Ozanan/gi, 'cidade Ozanan')
		.replace(/de Aze\tConjunto Margarida Rosa Azevedo/gi, 'Conjunto Margarida Rosa Azevedo')
		.replace(/Havan Uberaba\t507\tAvenida Márcia Helena Moreira Silva/gi, 'Avenida Márcia Helena Moreira Silva\t507')
		.replace(/(Cristal Garden\t\d)\tRodovia Edílson Lamartine Mendes/gi, '$1')
		.replace(/(Chácara Quinta DEll Rey), Unnamed Road	(Quintas Del Rei)/gi, '$1\t\t$2')
		.replace(/(Condomínio Terra Nova Uberaba	261)	Avenida Geraldo Formiga do Nascimento/gi, '$1')
		.replace(/ R\. Daniel Bertoldi/gi, '\tRua Daniel Bertoldi')
		.replace(/(Grupo RL Máquinas	65)	Avenida Márcia Helena Moreira Silva/gi, '$1')
		.replace(/(LB diesel mecânica Pesada)\n(153)	Rua Clara Alves de Mello/gi, '$1\t$2')
		.replace(/(Maqnelson Agrícola LTDA	1243)	BR-050/gi, '$1')
		.replace(/(Maqnelson Agrícola LTDA	1243), (Parque das Américas)/gi, '$1\t$2')
		.replace(/(83), (Parque das Laranjeiras I)/gi, '$1\t$2')
		.replace(/(221), (Chácaras Recanto das Flores)/gi, '$1\t$2')
		.replace(/Parque Rural (Fazendinha Era Uma Vez)	 Conceição Aveiro[\n\t]*(278)	Rua Maria Helena de Oliveira Aveiro/gi, '$1\t$2')
		.replace(/de Aze[ \t]*(Conjunto Margarida Rosa Azevedo)/gi, '$1')
		.replace(/conveniência diesel graal\t380/gi, 'conveniência diesel graal\t\t\t380')
		.replace(/(Lets Express)\t(Logística e Transporte)\t(709)\tAvenida José Eustáquio de Melo/gi, '$1 $2\t$3')
		.replace(/(Graal Antares)	 S\/N BR-050, (Hyléa Parque)/gi, '$1\t\t$2')
		.replace(/(posto Graal)[\t ]*(Parque Hileia)/gi, '$1\t\t$2')
		.replace(/(Ch Portal Sol)[\t ]*Conjunto Uberaba/gi, '$1')
		.replace(/(Rua Professor Vereador Murilo Pacheco de)[\t ]*(Menezes)	(\d+)/gi, '$1 $2\t$3')
		.replace(/(Empório Laranjeiras\t297)\tAvenida Orlando de Faria/gi, '$1')
		.replace(/Quintas del rey[\t ]*Quintas Del Rey/gi, 'Quintas Del Rey')
		.replace(/(\d+), (Parque das Laranjeiras)/gi, '$1\t$2')
		.replace(/Engenheiro Evaristo de Paula[\t ]+Felicíssimo/gi, 'Engenheiro Evaristo de Paula Felicíssimo')
		.replace(/(Residencial Mario Franco)[\n\t]*105	Rua Dez	Condomínio Residencial Mário Franco/gi, '$1')
		.replace(/(Residencial Estância dos Ipês),\t+-427, Residencial, Uberaba,minas Gerais/gi, '$1\t')
		.replace(/(Residencial Estância dos Ipês),\t+-427, Residencial\tminas Gerais/gi, '$1\t')
		.replace(/(Ozanan|Parque das Laranjeiras(?: I+)?|Laranjeiras(?: I+)?|Parque das Américas|Conj\. Margarida Rosa Azevedo)\tminas Gerais\t?/gi, '$1\t')
		.replace(/((?:Estância dos Ipês|Residencial Estância dos Ipês|Condomínio Residencial Mário Franco)\t)minas Gerais/gi, '$1\t')
		.replace(/(?<=(?:^|\n)\d+\t)(Condomínio Estância dos Ipês|Estância dos Ipês|Residencial Estância dos Ipês|Condomínio Residencial M[áa]rio Franco|Residencial M[áa]rio Franco)\t+(\d{5}-\d{3})/gi, '$1\t\t\t$2')
		.replace(/(?<=(?:^|\n)\d+\t)(Condomínio Estância dos Ipês|Estância dos Ipês|Residencial Estância dos Ipês|Condomínio Residencial M[áa]rio Franco|Residencial M[áa]rio Franco)\t+(\d\d:\d\d)/gi, '$1\t\t\t\t$2')
		.replace(/Rua Dez\t+(Condomínio Residencial Mário Franco)/gi, '$1')
		.replace(/(Téles Mendes	)(\d+)\t+Rua Doutor/gi, '$1$2')
		.replace(/(Alonso Téles Mendes)[ \n]*(\d{3,})\t+/gi, '$1\t$2\t')
		.replace(/(Aurotec)\t(Avenida Márcia Helena Moreira Silva)\tCondomínio Residencial Mário Franco/gi, '$1\t\t$2')
		.replace(/(Rua Luís Próspero)[\n\t]*(\d+)\t+Rua Luiz Próspero/gi, '$1\t$2')
		.replace(/(P3)[\n\t]*(\d+)\t+Rua Lourival Pereira Gomes/gi, '$1\t$2')
		.replace(/(Rua Luis Sérgio de Souza Oliveira)\n(\d+)\t+/gi, '$1\t$2\t')
		.replace(/(MARELI Transportes & Logística)\tAv José[\n ]+(10)\t(Avenida André Crozara)\t+Residencial Mario Franco/gi, '$1\t$2\t$3')
		.replace(/(\d+), (Jardim Ipiranga)/gi, '$1\t$2')
		.replace(/cidade (Ozanan),?/gi, '$1')
		.replace(/Loteamento (das Américas)/gi, '$1')
		.replace(/Conjunto Margarida Rosa de Aze\b/gi, 'Conjunto Margarida Rosa Azevedo')
		.replace(/Laranjeiras,/gi, 'Laranjeiras')
		.replace(/bairro Laranjeiras/gi, 'Laranjeiras')
		.replace(/(Damha I*) Residencial Uberaba/gi, '$1') 
		.replace(/Uberaba\tminas Gerais/gi, '')
		.replace(/[\t ]*MG/gi, '\t\t\t')
		.replace(/\n(?=[-(\t])/gi, '')
		.replace(/<span style="white-space:pre">	<\/span>/gi, '\t')
		.replace(/<br>\n?/gi, '')
		.replace(/I I/g, 'II')
		.replace(/do s /gi, 'dos ')
		.replace(/da s /gi, 'dos ')
		.replace(/ n o /gi, ' no ')
		.replace(/de\tPaiva/gi, 'de Paiva')
		.replace(/\t(?=Godoy)/gi, ' ')
		.replace(/^\n1/gi, '1')
		.replace(/, (\d+)\b(?!;)/gi, '\t$1')
		.replace(/(bloco)\n(\d+)/gi, '$1 $2')
		.replace(/(\b\d+\t(?:R\.?|Rua|Av\.?|Avenida|Trav\.?|Travessa|Al\.?|Alameda|Estr\.?|Estrada)[^\t]*?) (\d+)(?=\t)/gi, '$1\t$2')
		.replace(/[\t ](\d+[\t ](?:R\.?|Rua|Av\.?|Avenida|Trav\.?|Travessa|Al\.?|Alameda|Estr\.?|Estrada)\b)/gi, '\n$1')
		.replace(/(\b\d+\t[^\t]+\t\d+\t[^\t]+)\t(?=\d{2}:\d{2})/g,'$1\t\t')
		.replace(/(ap ?\d+)\t+([A-Za-z]+)/g,'$1 $2')
		.replace(/(\d+)\n(\d+)(?=\n)/g,'$1$2')
		.replace(/([A-Za-z]+)\t(\d+:\d+\t\d+:\d+)/g,'$1\t\t$2')
		.replace(/(\d+:\d+)\t{2,}(\d+:\d+)/g,'$1\t$2')
		.replace(/\b((?<!-)\d+\t)(\d\d:\d\d\t\d\d:\d\d)/g,'$1\t\t$2')
		.replace(/([A-Za-zÀ-ÿ]+)\n([A-Za-zÀ-ÿ]+)/g,'$1$2')
		.replace(/&amp;/g,'&')
		.replace(/(MARELI Transportes & Logística)[\n ]+(10)\t(Avenida André Crozara)/gi, '$1\t$2\t$3')
		.replace(/\t{2,}380/gi, '\t380')
		.replace(/\n(\d+[a-z])/g, '\t$1')
		.replace(/(\d\d:\d\d)(\d+)/gi, '$1\t$2')
		;
	return text;
}

function corrigirPalavras(texto) {
	const regras = [
		{ correto: 'mecânica', base: 'mecânica' },
		{ correto: 'Uberaba', base: 'Uberaba' },
		{ correto: 'Cartafina', base: 'Cartafina' },
		{ correto: 'rota', base: 'rota' },
		{ correto: 'Costa', base: 'Costa' },
		{ correto: 'min', base: 'min' },
		{ correto: 'Prata', base: 'Prata' },
		{ correto: 'Oliveira', base: 'Oliveira' },
		{ correto: 'Oliveira Prata', base: 'Oliveira Prata' },
		{ correto: 'morador', base: 'morador' },
		{ correto: 'Abadia', base: 'Abadia' },
		{ correto: 'Silva', base: 'Silva' },
		{ correto: 'Adiantado', base: 'Adiantado' },
		{ correto: 'Atrasado', base: 'Atrasado' },
		{ correto: 'Umuarama', base: 'Umuarama' },
		{ correto: 'Palmeiras', base: 'Palmeiras' },
		{ correto: 'tutunas', base: 'tutunas' },
		{ correto: 'Freire', base: 'Freire' },
		{ correto: 'Sol', base: 'Sol' },
		{ correto: 'Canadá', base: 'Canadá' },
		{ correto: 'Residencial', base: 'Residencial' },
		{ correto: 'Alfredo', base: 'Alfredo' },
		{ correto: 'Gerais', base: 'Gerais' },
		{ correto: 'Borges', base: 'Borges' },
		{ correto: 'Beija-Flor', base: 'Beija-Flor' },
		{ correto: 'Conjunto', base: 'Conjunto' },
		{ correto: 'minas', base: 'minas' },
		{ correto: 'Morumbi', base: 'Morumbi' },
		{ correto: 'Professor', base: 'Professor' },
		{ correto: 'Pacaembu', base: 'Pacaembu' },
		{ correto: 'bloco', base: 'boco' },
		{ correto: 'ramid', base: 'ramid' },
		{ correto: 'Mauad', base: 'Mauad' },
		{ correto: 'espanha', base: 'espanha' },
		{ correto: 'Derenusson', base: 'Derenusson' },
		{ correto: 'na', base: 'na' },
		{ correto: 'da', base: 'da' },
		{ correto: 'du', base: 'du' },
		{ correto: 'de', base: 'de' },
		{ correto: 'Morada', base: 'Morada' },
		{ correto: 'deixar', base: 'deixar' },
		{ correto: 'Beatriz', base: 'Beatriz' },
		{ correto: 'Address', base: 'Address' },
		{ correto: 'Estimated ', base: 'Estimated' },
		{ correto: 'Arrival', base: 'Arrival' },
		{ correto: 'Estimated Arrival', base: 'EstimatedArrival' },
		{ correto: 'Time', base: 'Time' },
		{ correto: 'Actual', base: 'Actual' },
		{ correto: 'Notes', base: 'Notes' },
		{ correto: 'Avenida', base: 'Avenida' },
		{ correto: 'Doutor', base: 'Doutor' },
		{ correto: 'José', base: 'José' },
		{ correto: 'Ferreira', base: 'Ferreira' },
		{ correto: 'Jockey', base: 'Jockey' },
		{ correto: 'Park', base: 'Park' },
		{ correto: 'buraco', base: 'buraco' },
		{ correto: 'energia', base: 'energia' },
		{ correto: 'cima', base: 'cima' },
		{ correto: 'Antônio', base: 'Antônio' },
		{ correto: 'Fatureto', base: 'Fatureto' },
		{ correto: 'Grande', base: 'Grande' },
		{ correto: 'Horizonte', base: 'Horizonte' },
		{ correto: 'Azevedo', base: 'Azevedo' },
		{ correto: 'destino', base: 'destino' },
		{ correto: 'Industrial', base: 'Industrial' },
		{ correto: 'Jardim', base: 'Jardim' },
		{ correto: 'Fiori', base: 'Fiori' },
		{ correto: 'número', base: 'número' },
		{ correto: 'lemes', base: 'lemes' },
		{ correto: 'apartamento', base: 'apartamento' },
		{ correto: 'Fontes', base: 'Fontes' },
		{ correto: 'Afrânio', base: 'Afrânio' },
		{ correto: 'Universitário', base: 'Universitário' },
		{ correto: 'Olinda', base: 'Olinda' },
		{ correto: 'Leblon', base: 'Leblon' },
		{ correto: 'Retiro', base: 'Retiro' },
		{ correto: 'São', base: 'São' },
		{ correto: 'vizinho', base: 'vizinho' },
		{ correto: 'Geraldo', base: 'Geraldo' },
		{ correto: 'Santa', base: 'Santa' },
		{ correto: 'Maria', base: 'Maria' },
		{ correto: 'dumont', base: 'dumont' },
		{ correto: 'Alameda', base: 'Alameda' },
		{ correto: 'Lilás', base: 'Lilás' },
		{ correto: 'balcão', base: 'balcão' },
		{ correto: 'esquina', base: 'esquina' },
		{ correto: 'correio', base: 'correio' },
		{ correto: 'para', base: 'para' },
		{ correto: 'amarelo', base: 'amarelo' },
		{ correto: 'Neves', base: 'Neves' },
		{ correto: 'Presidente', base: 'Presidente' },
		{ correto: 'Tancredo', base: 'Tancredo' },
		{ correto: 'terrenos', base: 'terrenos' },
		{ correto: 'Bento', base: 'Bento' },
		{ correto: 'Teles', base: 'Teles' },
		{ correto: 'Santo', base: 'Santo' },
		{ correto: 'América', base: 'América' },
		{ correto: 'Esperança', base: 'Esperança' },
		{ correto: 'Habitacional', base: 'Habitacional' },
		{ correto: 'Silverio', base: 'Silverio' },
		{ correto: 'Barbosa', base: 'Barbosa' },
		{ correto: 'Lebon', base: 'Lebon' },
		{ correto: 'Nossa', base: 'Nossa' },
		{ correto: 'Rodrigues', base: 'Rodrigues' },
		{ correto: 'Telles', base: 'Telles' },
		{ correto: 'Imperador', base: 'Imperador' },
		{ correto: 'Pontal', base: 'Pontal' },
		{ correto: 'Álamos', base: 'Álamos' },
		{ correto: 'Gameleiras', base: 'Gameleiras' },
		{ correto: 'por', base: 'por' },
		{ correto: 'Parque', base: 'Parque' },
		{ correto: 'Jessica', base: 'Jessica' },
		{ correto: 'Jéssica', base: 'Jéssica' },
		{ correto: 'Mello', base: 'Mello' },
		{ correto: 'Valim', base: 'Valim' },
		{ correto: 'Chica', base: 'Chica' },
		{ correto: 'serralheria', base: 'serralheria' },
		{ correto: 'frente', base: 'frente' },
		{ correto: 'Senhora', base: 'Senhora' },
		{ correto: 'lado', base: 'lado' },
		{ correto: 'dentro', base: 'dentro' },
		{ correto: 'Marajo', base: 'Marajo' },
		{ correto: 'Marajó', base: 'Marajó' },
		{ correto: 'Girassóis', base: 'Girassóis' },
		{ correto: 'Margarida', base: 'Margarida' },
		{ correto: 'damasceno', base: 'damasceno' },
		{ correto: 'tomate', base: 'tomate' },
		{ correto: 'Paula', base: 'Paula' },
		{ correto: 'Hileia', base: 'Hileia' },
		{ correto: 'Hiléia', base: 'Hiléia' },
		{ correto: 'tocar', base: 'tocar' },
		{ correto: 'Benedito', base: 'Benedito' },
		{ correto: 'Villaggio', base: 'Villaggio' },
		{ correto: 'Salomão', base: 'Salomão' },
		{ correto: 'Aquarius', base: 'Aquarius' },
		{ correto: 'vizinha', base: 'vizinha' },
		{ correto: 'Cândida', base: 'Cândida' },
		{ correto: 'Cândida', base: 'Candida' },
		{ correto: 'Lourdes', base: 'Lourdes' },
		{ correto: 'Era', base: 'Era' },
		{ correto: 'Nova', base: 'Nova' },
		{ correto: 'informado', base: 'informado' },
		{ correto: 'horas', base: 'horas' },
		{ correto: 'Boticário', base: 'Boticário' },
		{ correto: 'Villefort', base: 'Villefort' },
		{ correto: 'Copacabana', base: 'Copacabana' },
		{ correto: 'Tamareiras', base: 'Tamareiras' },
		{ correto: 'Bela', base: 'Bela' },
		{ correto: 'Ilha', base: 'Ilha' },
		{ correto: 'varejão', base: 'varejão' },
		{ correto: 'mercearia', base: 'mercearia' },
		{ correto: 'Colinas', base: 'Colinas' },
		{ correto: 'frangos', base: 'frangos' },
		{ correto: 'Sete', base: 'Sete' },
		{ correto: 'bloco', base: 'bloco' },
		{ correto: 'Gomes', base: 'Gomes' },
		{ correto: 'Simone', base: 'Simone' },
		{ correto: 'casa', base: 'casa' },
		{ correto: 'Graças', base: 'Graças' },
		{ correto: 'errado', base: 'errado' },
		{ correto: 'portaria', base: 'portaria' },
		{ correto: 'cosmopolitan', base: 'cosmopolitan' },
		{ correto: 'jogar', base: 'jogar' },
		{ correto: 'garagem', base: 'garagem' },
		{ correto: 'platina', base: 'platina' },
		{ correto: 'Jefferson', base: 'Jefferson' },
		{ correto: 'jato', base: 'jato' },
		{ correto: 'Guanabara', base: 'Guanabara' },
		{ correto: 'Eugenio', base: 'Eugenio' },
		{ correto: 'Rezende', base: 'Rezende' },
		{ correto: 'loja', base: 'loja' },
		{ correto: 'estacionamento', base: 'estacionamento' },
		{ correto: 'ao', base: 'ao' },
		{ correto: 'Portal', base: 'Portal' },
		{ correto: 'pet', base: 'pet' },
		{ correto: 'Souza', base: 'Souza' },
		{ correto: 'Silvério', base: 'Silvério' },
		{ correto: 'artesanal', base: 'artesanal' },
		{ correto: 'entregue', base: 'entregue' },
		{ correto: 'cidade', base: 'cidade' },
		{ correto: 'Santos', base: 'Santos' },
		{ correto: 'passar', base: 'passar' },
		{ correto: 'Marcos', base: 'Marcos' },
		{ correto: 'bebidas', base: 'bebidas' },
		{ correto: 'conveniência', base: 'conveniência' },
		{ correto: 'borracharia', base: 'borracharia' },
		{ correto: 'Joaquim', base: 'Joaquim' },
		{ correto: 'comércio', base: 'comércio' },
		{ correto: 'macarrão', base: 'macarrão' },
		{ correto: 'Teixeira', base: 'Teixeira' },
		{ correto: 'Helena', base: 'Helena' },
		{ correto: 'dentista', base: 'dentista' },
		{ correto: 'Bárbara', base: 'Bárbara' },
		{ correto: 'cabeleireiro', base: 'cabeleireiro' },
		{ correto: 'barbearia', base: 'barbearia' },
		{ correto: 'Emerenciano', base: 'Emerenciano' },
		{ correto: 'bar', base: 'bar' },
		{ correto: 'Esplanada', base: 'Esplanada' },
		{ correto: 'Amui', base: 'Amui' },
		{ correto: 'Glória', base: 'Glória' },
		{ correto: 'Antônia', base: 'Antônia' },
		{ correto: 'Mangueiras', base: 'Mangueiras' },
		{ correto: 'Mônica', base: 'Mônica' },
		{ correto: 'Bernadino', base: 'Bernadino' },
		{ correto: 'Elza', base: 'Elza' },
		{ correto: 'Cássio', base: 'Cássio' },
		{ correto: 'Unidos', base: 'Unidos' },
		{ correto: 'muro', base: 'muro' },
		{ correto: 'pequeno', base: 'pequeno' },
		{ correto: 'pizzaria', base: 'pizzaria' },
		{ correto: 'farmácia', base: 'farmácia' },
		{ correto: 'entregar', base: 'entregar' },
		{ correto: 'do', base: 'do' },
		{ correto: 'Flamboyant', base: 'Flamboyant' },
		{ correto: 'Eugênio', base: 'Eugênio' },
		{ correto: 'Lago', base: 'Lago' },
		{ correto: 'Reis', base: 'Reis' },
		{ correto: 'Europark', base: 'Europark' },
		{ correto: 'Mirante', base: 'Mirante' },
		{ correto: 'panificadora', base: 'panificadora' },
		{ correto: 'portão', base: 'portão' },
		{ correto: 'Flor', base: 'Flor' },
		{ correto: 'Luciano', base: 'Luciano' },
		{ correto: 'Carolina', base: 'Carolina' },
		{ correto: 'Alexandre', base: 'Alexandre' },
		{ correto: 'supermercados', base: 'supermercados' },
		{ correto: 'Esposição', base: 'Esposição' },
		{ correto: 'Bom', base: 'Bom' },
		{ correto: 'Bandeirantes', base: 'Bandeirantes' },
		{ correto: 'encontrado', base: 'encontrado' },
		{ correto: 'piso', base: 'piso' },
		{ correto: 'Sebastião', base: 'Sebastião' },
		{ correto: 'Soares', base: 'Soares' },
		{ correto: 'Champagnhat', base: 'Champagnhat' },
		{ correto: 'Triana', base: 'Triana' },
		{ correto: 'Laranjeiras', base: 'Laranjeiras' },
		{ correto: 'Américas', base: 'Américas' },
		{ correto: 'Rosa', base: 'Rosa' },
		{ correto: 'Resende', base: 'Resende' },
		{ correto: 'Planalto', base: 'Planalto' },
		{ correto: 'profirio', base: 'profirio' },
		{ correto: 'Ozanan', base: 'Ozanan' },
		{ correto: 'das', base: 'das' },
		{ correto: 'achcar', base: 'achcar' },
		{ correto: 'maquiagem', base: 'maquiagem' },
		{ correto: 'Campos', base: 'Campos' },
		{ correto: 'Ramos', base: 'Ramos' },
		{ correto: 'Sousa', base: 'Sousa' },
		{ correto: 'Real', base: 'Real' },
		{ correto: 'Vitoria', base: 'Vitoria' },
		{ correto: 'transportadora', base: 'transportadora' },
		{ correto: 'Francisco', base: 'Francisco' },
		{ correto: 'Flores', base: 'Flores' },
		{ correto: 'Faria', base: 'Faria' },
		{ correto: 'Ipiranga', base: 'Ipiranga' },
		{ correto: 'bairro', base: 'bairro' },
		{ correto: 'lavanderia', base: 'lavanderia' },
		{ correto: 'coqueiro', base: 'coqueiro' },
		{ correto: 'Condomínio', base: 'Condomínio' },
		{ correto: 'Formiga', base: 'Formiga' },
		{ correto: 'Porfírio', base: 'Porfírio' },
		{ correto: 'Aparecida', base: 'Aparecida' },
		{ correto: 'tratores', base: 'tratores' },
		{ correto: 'Franco', base: 'Franco' },
		{ correto: 'brecha', base: 'brecha' },
		{ correto: 'registro', base: 'registro' },
		{ correto: 'Coutinho', base: 'Coutinho' },
		{ correto: 'Henrique', base: 'Henrique' },
		{ correto: 'Marcelo', base: 'Marcelo' },
		{ correto: 'Seriema', base: 'Seriema' },
		{ correto: 'Mendes', base: 'Mendes' },
		{ correto: 'Manhattan', base: 'Manhattan' },
		{ correto: 'Eustáquio', base: 'Eustáquio' },
		{ correto: 'Estrela', base: 'Estrela' },
		{ correto: 'Vitória', base: 'Vitória' },
		{ correto: 'Vila', base: 'Vila' },
		{ correto: 'distribuidora', base: 'distribuidora' },
		{ correto: 'prédio', base: 'prédio' },
		{ correto: 'caixinha', base: 'caixinha' },
		{ correto: 'barzinho', base: 'barzinho' },
		{ correto: 'MG', base: 'MG' },
		{ correto: 'Boa', base: 'Boa' },
		{ correto: 'coqueiros', base: 'coqueiros' },
		{ correto: 'garden', base: 'garden' },
		{ correto: 'Pontes', base: 'Pontes' },
		{ correto: 'lateral', base: 'lateral' },
		{ correto: 'diesel', base: 'diesel' },
		{ correto: 'Gonçalves', base: 'Gonçalves' },
		{ correto: 'Pacheco', base: 'Pacheco' },
		{ correto: 'Amaral', base: 'Amaral' },
		{ correto: 'Murilo', base: 'Murilo' },
		{ correto: 'gohr', base: 'gohr' },
		{ correto: 'posto', base: 'posto' },
		{ correto: 'Induberaba', base: 'Induberaba' },
		{ correto: 'Paiva', base: 'Paiva' },
		{ correto: 'Cunha', base: 'Cunha' },
		{ correto: 'Onofre', base: 'Onofre' },
		{ correto: 'Mário', base: 'Mário' },
		{ correto: 'beleza', base: 'beleza' },
		{ correto: 'oficina', base: 'oficina' },
		{ correto: 'Correia', base: 'Correia' },
		{ correto: 'Chacaras', base: 'Chácaras' },
		{ correto: 'Vitoria', base: 'Vitória' },
		{ correto: 'Aze', base: 'Aze' },
		{ correto: 'lanchinho', base: 'lanchinho' },
		{ correto: 'André', base: 'André' },
		{ correto: 'Andre', base: 'Andre' },
		{ correto: 'Pereira', base: 'Pereira' },
		{ correto: 'imperial', base: 'imperial' },
		{ correto: 'outro', base: 'outro' },
		{ correto: 'Sérgio', base: 'Sérgio' },
		{ correto: 'Tavares', base: 'Tavares' },
		{ correto: 'Lage', base: 'Lage' },
		{ correto: 'computadores', base: 'computadores' },
		{ correto: 'Carvalho', base: 'Carvalho' },
		{ correto: 'baracat', base: 'baracat' },
		{ correto: 'pelo', base: 'pelo' },
		{ correto: 'Quintas', base: 'Quintas' },
		{ correto: 'David', base: 'David' },
		{ correto: 'Almeida', base: 'Almeida' },
		{ correto: 'Ferrete', base: 'Ferrete' },
		{ correto: 'Guimarães', base: 'Guimarães' },
		{ correto: 'Dom', base: 'Dom' },
		{ correto: 'Rua', base: 'Rua' },
		{ correto: 'palmeira', base: 'palmeira' },
		{ correto: 'Waldemar', base: 'Waldemar' },
		{ correto: 'Morais', base: 'Morais' },
		{ correto: 'Cristovão', base: 'Cristovão' },
		{ correto: 'Lamartine', base: 'Lamartine' },
		{ correto: 'fundo', base: 'fundo' },
		{ correto: 'Vereador', base: 'Vereador' },
		{ correto: 'Jesus', base: 'Jesus' },
		{ correto: 'Alberto', base: 'Alberto' },
		{ correto: 'Kenedy', base: 'Kenedy' },
		{ correto: 'Conceição', base: 'Conceição' },
		{ correto: 'Corrêa', base: 'Corrêa' },
		{ correto: 'Clara', base: 'Clara' },
		{ correto: 'Avelino', base: 'Avelino' },
		{ correto: 'Menezes', base: 'Menezes' },
		{ correto: 'Coelho', base: 'Coelho' },
		{ correto: 'Frange', base: 'Frange' },
		{ correto: 'relógio', base: 'relógio' },
		{ correto: 'Custódio', base: 'Custódio' },
	];

	for (const { correto, base } of regras) {
	const pattern = base.split('').join('\\s*');

	const regex = new RegExp(
		'(?<![A-Za-zÀ-ÿ0-9])' +
		pattern +
		'(?![A-Za-zÀ-ÿ0-9])',
		'gi'
	);

	texto = texto.replace(regex, correto);
}

	return texto;
}
