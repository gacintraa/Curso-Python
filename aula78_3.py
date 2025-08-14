# Métodos úteis:
# add, update, clear, discard

# Operadores úteis:
# união | união (union) - Une
# intersecção & (intersection) - Itens presentes em ambos
# diferença - Itens presentes apenas no set da esquerda
# diferença simétrica ^ - Itens que não estão em ambos

s1 = set()
s1.add('Gabriel') # O Add adiciona a string inteira
s1.add(1)
# s1.add(1,2) # Da erro pois so aceita um valor 
s1.update('Hello, World') # O update adiciona os iteraveis da string
s1.update(('Ola Mundo', 1, 2, 3)) # Uma alternativa é passar como um item do iteravel
print(s1)

s1.discard('Ola Mundo') # Elimina um valor 
print(s1)

s1.clear() # Limpa o set
print(s1)
