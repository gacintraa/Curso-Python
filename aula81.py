# Introdução à função lambda (função anônima de uma linha)
# A função lambda é uma função como qualquer
# outra em Python. Porém, são funções anônimas
# que contém apenas uma linha. Ou seja, tudo
# deve ser contido dentro de uma única
# expressão.


lista = [4, 32, 1, 34, 5, 6, 6, 21, ]
lista.sort() # Ordena a lista 
print(lista)

# sorted(lista) # Cria uma lista

lista.sort(reverse=True) # Ordena de tras pra frente
print(lista)

lista_teste = [
    {'nome': 'Luiz', 'sobrenome': 'miranda'},
    {'nome': 'Maria', 'sobrenome': 'Oliveira'},
    {'nome': 'Daniel', 'sobrenome': 'Silva'},
    {'nome': 'Eduardo', 'sobrenome': 'Moreira'},
    {'nome': 'Aline', 'sobrenome': 'Souza'},
]

# lista_teste.sort() # Assim da erro pq ele não sabe ordenar esse tipo de lista 

def ordena(item):
    return item['nome'] # Aqui passamos pelo o que queremos que seja ordenado

lista_teste.sort(key=ordena) # Aqui passamos uma função pra que o python saiba ordenar 

for item in lista_teste:
    print(item)

print()
print()

lista_teste.sort(key=lambda item: item['sobrenome']) # Faz a mesma coisa mas 

for item in lista_teste:
    print(item)

# l234 = lista.sort()
# print(l234) # Isso printa none pois o .sort atua somente na lista original 

l1 = sorted(lista_teste, key=lambda item: item['nome']) # Assim que fazemos pra criar uma nova lista com os valores ordenados
l2 = sorted(lista_teste, key=lambda item: item['sobrenome'])

def exibir(lista):
    for item in lista:
        print(item)
    print()


exibir(l1)
exibir(l2)