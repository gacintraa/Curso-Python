# Sets - Conjuntos em Python (tipo set)
# Conjuntos são ensinados na matemática
# https://brasilescola.uol.com.br/matematica/conjunto.htm
# Representados graficamente pelo diagrama de Venn
# Sets em Python são mutáveis, porém aceitam apenas
# tipos imutáveis como valor interno.

# Criando um set
# set(iterável) ou {1, 2, 3}
s1 = set() # Cria um set vazio
d1 = {} # Cria um dicionario
print(s1)
print(type(s1), type(d1))
s2 = set('Gabriel') # Se colocarmos um elemento iteralvel ele quebra 
print(s2, type(s2))

s3 = {'Ga', 1, 2, 3} # As chaves tb criam um set e aqui ele nao itera o elemento
print(s3)
