# Variaveis
# Sao utilizadas para salvar algo na memoria do pc
# Sinal de igual e o operador de atribuicao
# Utilizado para abreviar, evitar repeticao

nome_completo = 'Gabriel Cintra'
soma_dois_mais_dois = 2+2 # Valor literal (soma de valores completo)
print(nome_completo, soma_dois_mais_dois) # Gabriel Cintra 4

# int_um = int('1')
int_um = bool('1')
print(int_um, type(int_um))

# As variaveis tem que explicar 
# diretamente o que a variavel é
# portanto o int_um com valor bool nao e muito legivel
nome = 'Ga'
idade = 23
maior_de_idade = idade >= 18 # Retorna um valor bool (pois esta comparando)
print('Nome:', nome, '\n', 'Idade:', idade)
print('E maior? \n -', maior_de_idade)