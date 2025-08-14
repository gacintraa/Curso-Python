# for e range
# range -> range(start, stop, step)
# range nao dependo do for e nem vice-versa

# quando passamos um valor so ele identifica como o stop, o start vira 0 e step 1
# o valor do stop nao aparece no final
numero = range(10) 
numero2 = range(5,10) 
numero3 = range(5,10,2) 
numero4 = range(0,-10,-1) 
numero5 = range(0,100,2) # os multiplos de 2
print(numero)
print(numero2)
print(numero3)
print(numero3[2]) # lembrando q os numeros sao numerados na ordem do python (comeca no 0)
print(numero4)


for valor in numero5:
    print(valor)
