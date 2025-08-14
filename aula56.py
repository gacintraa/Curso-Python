# split e join com list e str
# split - divide uma string
# join - une uma string 

frase = '     Olha so que    ,    coisa interessante          '

lista_de_palavras = frase.split() #utiliza espacos em branco para quebrar a palavra
lista_frases = frase.split(',') #utiliza a virgula para quebrar a palavra
lista_frases2 = frase.split(', ') #utiliza a virgula para quebrar a palavra
print(lista_de_palavras)
print(lista_frases)
print(lista_frases2)

listas_frases_fixed = []
for i, frase in enumerate(lista_frases):
   #lista_frases[i] = lista_frases[i].strip()) # strip corta os espacos do comeco e do fim  # rstrip corta so espacos da direita e lstrip os da esquerda 
    listas_frases_fixed.append(lista_frases[i].strip())

print(listas_frases_fixed)
print(lista_frases)


frases_unidas = '-'.join('abc') # no join falamos qual o separador
print(frases_unidas)

frases_unidas2 = ', '.join(listas_frases_fixed)
print(frases_unidas2)